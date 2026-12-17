import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDatabase } from "@/lib/db";
import { ensureDatabaseInitialized } from "@/lib/db/init";
import { users } from "@/lib/db/schema";
import { ensureUserOrganization, recordAudit } from "@/lib/auth/customer";
import { setSessionCookie } from "@/lib/auth/session";
import { generateId, sanitizeText } from "@/lib/security/sanitize";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

const registerSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  password: z.string().min(8).max(128),
  workspaceName: z.string().max(160).optional(),
  privacyConsent: z.boolean().refine((v) => v === true, "Privacy consent is required."),
});

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(`register:${getClientIp(req)}`, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "Too many attempts. Please wait a moment." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid registration details." },
        { status: 400 }
      );
    }

    await ensureDatabaseInitialized();
    const db = getDatabase();
    const email = parsed.data.email.trim().toLowerCase();
    const name = sanitizeText(parsed.data.name, 120);

    const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (existing.length > 0) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const userId = generateId("usr").slice(0, 36);
    const passwordHash = await bcrypt.hash(parsed.data.password, 10);

    await db.insert(users).values({
      id: userId,
      email,
      passwordHash,
      name,
      role: "CUSTOMER",
      active: true,
    });

    const org = await ensureUserOrganization(
      userId,
      sanitizeText(parsed.data.workspaceName || name, 160),
      false
    );

    await setSessionCookie({
      userId,
      email,
      name,
      role: "CUSTOMER",
      organizationId: org.id,
      organizationName: org.name,
      isDemo: false,
    });

    await recordAudit({
      userId,
      userEmail: email,
      action: "CUSTOMER_REGISTERED",
      targetType: "USER",
      targetId: userId,
      notes: `New workspace "${org.name}" created.`,
    });

    return NextResponse.json(
      { user: { id: userId, email, name, role: "CUSTOMER", organizationId: org.id, organizationName: org.name } },
      { status: 201 }
    );
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ error: "Failed to create account." }, { status: 500 });
  }
}
