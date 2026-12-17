import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { getCurrentUser, SessionPayload } from "./session";
import { hasPermission, CmsAction } from "./rbac";
import { getDatabase } from "@/lib/db";
import { ensureDatabaseInitialized } from "@/lib/db/init";
import {
  auditLogs,
  generationHistory,
  organizationMembers,
  organizations,
  projects,
} from "@/lib/db/schema";
import { generateId, slugify } from "@/lib/security/sanitize";

export interface CustomerContext {
  user: SessionPayload;
  userId: string;
  email: string;
  name: string;
  organizationId: string;
  organizationName: string;
  isDemo: boolean;
}

export async function ensureUserOrganization(
  userId: string,
  name: string,
  isDemo = false
): Promise<{ id: string; name: string; isDemo: boolean }> {
  await ensureDatabaseInitialized();
  const db = getDatabase();

  const existing = await db
    .select({
      id: organizations.id,
      name: organizations.name,
      isDemo: organizations.isDemo,
    })
    .from(organizationMembers)
    .innerJoin(organizations, eq(organizationMembers.organizationId, organizations.id))
    .where(eq(organizationMembers.userId, userId))
    .limit(1);

  if (existing.length > 0) {
    return existing[0];
  }

  const orgId = generateId("org");
  const orgName = `${name.trim() || "My"}'s Workspace`;
  const orgSlug = `${slugify(orgName, "workspace")}-${orgId.slice(-6)}`;

  await db.insert(organizations).values({
    id: orgId,
    name: orgName,
    slug: orgSlug,
    ownerUserId: userId,
    plan: isDemo ? "DEMO_SANDBOX" : "FREE_PILOT",
    isDemo,
  });

  await db.insert(organizationMembers).values({
    id: generateId("mem"),
    organizationId: orgId,
    userId,
    role: "OWNER",
  });

  return { id: orgId, name: orgName, isDemo };
}

export async function getCustomerContext(): Promise<CustomerContext | null> {
  const session = await getCurrentUser();
  if (!session || !session.userId) return null;

  await ensureDatabaseInitialized();
  const db = getDatabase();

  if (session.organizationId) {
    const member = await db
      .select({
        orgId: organizations.id,
        orgName: organizations.name,
        isDemo: organizations.isDemo,
      })
      .from(organizationMembers)
      .innerJoin(organizations, eq(organizationMembers.organizationId, organizations.id))
      .where(
        and(
          eq(organizationMembers.userId, session.userId),
          eq(organizationMembers.organizationId, session.organizationId)
        )
      )
      .limit(1);

    if (member.length > 0) {
      return {
        user: session,
        userId: session.userId,
        email: session.email,
        name: session.name,
        organizationId: member[0].orgId,
        organizationName: member[0].orgName,
        isDemo: member[0].isDemo,
      };
    }
  }

  const org = await ensureUserOrganization(
    session.userId,
    session.name || session.email,
    Boolean(session.isDemo)
  );

  return {
    user: session,
    userId: session.userId,
    email: session.email,
    name: session.name,
    organizationId: org.id,
    organizationName: org.name,
    isDemo: org.isDemo,
  };
}

export async function requireCustomerContext(): Promise<
  { ctx: CustomerContext; errorResponse?: never } | { ctx?: never; errorResponse: NextResponse }
> {
  const ctx = await getCustomerContext();
  if (!ctx) {
    return {
      errorResponse: NextResponse.json(
        { error: "Authentication required. Please sign in to access your workspace." },
        { status: 401 }
      ),
    };
  }
  return { ctx };
}

export async function requireProjectAccess(
  projectId: string,
  organizationId: string
) {
  await ensureDatabaseInitialized();
  const db = getDatabase();
  const rows = await db
    .select()
    .from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.organizationId, organizationId)))
    .limit(1);

  if (rows.length === 0) {
    return null;
  }
  return rows[0];
}

export async function requireAdminAction(action: CmsAction): Promise<
  { user: SessionPayload; errorResponse?: never } | { user?: never; errorResponse: NextResponse }
> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      errorResponse: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  if (!hasPermission(user.role, action)) {
    return {
      errorResponse: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  return { user };
}

export async function recordAudit(params: {
  userId?: string | null;
  userEmail?: string | null;
  action: string;
  targetType: string;
  targetId?: string | null;
  notes?: string;
  metadata?: Record<string, unknown>;
}) {
  try {
    const db = getDatabase();
    await db.insert(auditLogs).values({
      id: generateId("log").slice(0, 36),
      userId: params.userId ?? null,
      userEmail: params.userEmail ?? null,
      action: params.action,
      targetType: params.targetType,
      targetId: params.targetId ?? null,
      notes: params.notes ?? null,
      metadata: params.metadata ?? null,
    });
  } catch (err) {
    console.warn("Audit log write failed:", err);
  }
}

export async function recordHistory(params: {
  projectId: string;
  organizationId: string;
  userId?: string | null;
  eventType: string;
  summary: string;
  artifactId?: string | null;
  version?: number | null;
}) {
  try {
    const db = getDatabase();
    await db.insert(generationHistory).values({
      id: generateId("hist"),
      projectId: params.projectId,
      organizationId: params.organizationId,
      userId: params.userId ?? null,
      eventType: params.eventType,
      summary: params.summary,
      artifactId: params.artifactId ?? null,
      version: params.version ?? null,
    });
  } catch (err) {
    console.warn("Generation history write failed:", err);
  }
}
