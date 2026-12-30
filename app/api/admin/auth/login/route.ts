import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDatabase } from "@/lib/db";
import { users, auditLogs } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { accountVersion,setSessionCookie } from "@/lib/auth/session";
import { UserRole } from "@/lib/auth/rbac";
import crypto from "crypto";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { verifySameOrigin } from "@/lib/security/http";

// Precomputed dummy bcrypt hash to equalize response timing when an email is not found
const DUMMY_HASH =
  "$2a$12$C6UzMDM.H6dfI/f/IKcEeO7H/kJ9oR9aP4mM0N7r1eX7bS6nB6C8e";

export async function POST(req: NextRequest) {
  try {
    const csrf = verifySameOrigin(req);
    if (!csrf.ok) {
      return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
    }

    const clientIp = getClientIp(req);
    if (!checkRateLimit("login:ip:" + clientIp, 10, 60_000).allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak percobaan. Coba lagi dalam 1 menit." },
        { status: 429 },
      );
    }

    const launcher = req.headers
      .get("content-type")
      ?.startsWith("application/x-www-form-urlencoded");
    const { email, password } = launcher
      ? Object.fromEntries(await req.formData())
      : await req.json();

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email ||
      !password ||
      password.length > 128
    ) {
      return NextResponse.json(
        { error: "Email dan password wajib diisi." },
        { status: 400 },
      );
    }

    const normalizedEmail = email.toLowerCase().trim();
    if (
      !checkRateLimit("login:acct:" + normalizedEmail, 8, 5 * 60_000).allowed
    ) {
      return NextResponse.json(
        { error: "Terlalu banyak percobaan pada akun ini. Coba lagi nanti." },
        { status: 429 },
      );
    }

    const db = getDatabase();
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, normalizedEmail))
      .limit(1);

    if (!user || !user.active || user.role === "CUSTOMER") {
      await bcrypt.compare(password, DUMMY_HASH);
      return NextResponse.json(
        { error: "Email atau password tidak valid." },
        { status: 401 },
      );
    }

    const passwordMatch = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatch) {
      return NextResponse.json(
        { error: "Email atau password tidak valid." },
        { status: 401 },
      );
    }

    // Set JWT Session Cookie
    await setSessionCookie({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role as UserRole,version:accountVersion(user.passwordHash),
    });

    // Record Audit Log
    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      userId: user.id,
      userEmail: user.email,
      action: "USER_LOGIN",
      targetType: "AUTH",
      targetId: user.id,
      notes: `Pengguna ${user.email} (${user.role}) berhasil masuk ke CMS.`,
    });

    if (launcher)
      return NextResponse.redirect(
        new URL("/admin/catalog", process.env.NEXT_PUBLIC_SITE_URL || req.url),
        303,
      );
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan internal pada server saat login." },
      { status: 500 },
    );
  }
}
