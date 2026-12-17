import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import { ensureDatabaseInitialized } from "@/lib/db/init";
import {
  buildArtifacts,
  generationRuns,
  organizations,
  projects,
  uploadedDocuments,
  users,
} from "@/lib/db/schema";
import { requireAdminAction } from "@/lib/auth/customer";
import { getProviderStatuses } from "@/lib/ai/provider";
import { ensureBuilderCatalogSeeded } from "@/lib/db/seed-builder";

export async function GET() {
  const auth = await requireAdminAction("builder:analytics");
  if (auth.errorResponse) return auth.errorResponse;

  await ensureDatabaseInitialized();
  await ensureBuilderCatalogSeeded();
  const db = getDatabase();

  const [allUsers, allOrgs, allProjects, allRuns, allArtifacts, allDocs] = await Promise.all([
    db
      .select({ id: users.id, name: users.name, email: users.email, role: users.role, active: users.active, createdAt: users.createdAt })
      .from(users)
      .orderBy(desc(users.createdAt))
      .limit(100),
    db.select().from(organizations).orderBy(desc(organizations.createdAt)).limit(100),
    db
      .select({
        id: projects.id,
        organizationId: projects.organizationId,
        name: projects.name,
        industry: projects.industry,
        status: projects.status,
        answeredCount: projects.answeredCount,
        isSample: projects.isSample,
        updatedAt: projects.updatedAt,
      })
      .from(projects)
      .orderBy(desc(projects.updatedAt))
      .limit(100),
    db.select().from(generationRuns).orderBy(desc(generationRuns.createdAt)).limit(100),
    db.select({ id: buildArtifacts.id, mode: buildArtifacts.mode }).from(buildArtifacts),
    db.select({ id: uploadedDocuments.id, status: uploadedDocuments.status }).from(uploadedDocuments),
  ]);

  const completedRuns = allRuns.filter((r) => r.status === "COMPLETED").length;
  const failedRuns = allRuns.filter((r) => r.status === "FAILED").length;
  const avgAnswered =
    allProjects.length > 0
      ? Math.round(allProjects.reduce((sum, p) => sum + (p.answeredCount || 0), 0) / allProjects.length)
      : 0;

  return NextResponse.json({
    metrics: {
      totalCustomers: allUsers.filter((u) => u.role === "CUSTOMER").length,
      totalUsers: allUsers.length,
      totalOrganizations: allOrgs.length,
      totalProjects: allProjects.length,
      avgIntakeAnswered: avgAnswered,
      totalDocuments: allDocs.length,
      totalArtifacts: allArtifacts.length,
      totalGenerationRuns: allRuns.length,
      completedRuns,
      failedRuns,
    },
    providers: getProviderStatuses(),
    users: allUsers,
    organizations: allOrgs,
    projects: allProjects,
    runs: allRuns,
  });
}
