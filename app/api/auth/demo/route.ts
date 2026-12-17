import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { getDatabase } from "@/lib/db";
import { ensureDatabaseInitialized } from "@/lib/db/init";
import { users } from "@/lib/db/schema";
import { ensureUserOrganization, recordAudit } from "@/lib/auth/customer";
import { createPocProjectForOrg, ensureBuilderCatalogSeeded } from "@/lib/db/seed-builder";
import { setSessionCookie } from "@/lib/auth/session";
import { generateId } from "@/lib/security/sanitize";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

/**
 * Provisions a brand-new, strictly isolated demo sandbox tenant pre-loaded with
 * the 70-answer flagship POC ("NewSystem Built With NewSystem").
 * Never shares data across visitors.
 */
export async function POST(req: NextRequest) {
  const rl = checkRateLimit(`demo:${getClientIp(req)}`, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "Too many demo requests. Please wait." }, { status: 429 });
  }

  try {
    await ensureDatabaseInitialized();
    await ensureBuilderCatalogSeeded();
    const db = getDatabase();

    const suffix = crypto.randomBytes(4).toString("hex");
    const userId = generateId("usr").slice(0, 36);
    const email = `demo-${suffix}@sandbox.newsystem.space`;
    const name = `Demo Builder (${suffix.slice(0, 4)})`;
    const randomPw = crypto.randomBytes(20).toString("hex");
    const passwordHash = await bcrypt.hash(randomPw, 8);

    await db.insert(users).values({
      id: userId,
      email,
      passwordHash,
      name,
      role: "CUSTOMER",
      active: true,
    });

    const org = await ensureUserOrganization(userId, `Sandbox ${suffix.slice(0, 4)}`, true);
    const pocProject = await createPocProjectForOrg(org.id, userId);

    await setSessionCookie({
      userId,
      email,
      name,
      role: "CUSTOMER",
      organizationId: org.id,
      organizationName: org.name,
      isDemo: true,
    });

    await recordAudit({
      userId,
      userEmail: email,
      action: "DEMO_SANDBOX_CREATED",
      targetType: "ORGANIZATION",
      targetId: org.id,
      notes: "Isolated demo sandbox provisioned with flagship NewSystem POC.",
    });

    return NextResponse.json(
      {
        user: { id: userId, email, name, role: "CUSTOMER", organizationId: org.id, organizationName: org.name, isDemo: true },
        projectId: pocProject.id,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Demo sandbox error:", err);
    return NextResponse.json({ error: "Failed to create demo workspace." }, { status: 500 });
  }
}
