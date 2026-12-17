import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDatabase } from "@/lib/db";
import { ensureDatabaseInitialized } from "@/lib/db/init";
import { users } from "@/lib/db/schema";
import { ensureUserOrganization, recordAudit } from "@/lib/auth/customer";
import { setSessionCookie } from "@/lib/auth/session";
import { UserRole } from "@/lib/auth/rbac";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(`login:${getClientIp(req)}`, 25, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "Too many login attempts. Please wait." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please enter a valid email and password." }, { status: 400 });
    }

    await ensureDatabaseInitialized();
    const db = getDatabase();
    const email = parsed.data.email.trim().toLowerCase();

    const rows = await db.select().from(users).where(eq(users.email, email)).limit(1);
    if (rows.length === 0 || !rows[0].active) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const user = rows[0];
    const ok = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!ok) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const org = await ensureUserOrganization(user.id, user.name, false);

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role as UserRole,
      organizationId: org.id,
      organizationName: org.name,
      isDemo: org.isDemo,
    });

    await recordAudit({
      userId: user.id,
      userEmail: user.email,
      action: "USER_LOGIN",
      targetType: "USER",
      targetId: user.id,
      notes: "Signed in to NewSystem workspace.",
    });

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        organizationId: org.id,
        organizationName: org.name,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
