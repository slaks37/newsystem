import React from "react";
import { notFound, redirect } from "next/navigation";
import { getCustomerContext, requireProjectAccess } from "@/lib/auth/customer";
import { ProjectShell } from "@/components/workspace/ProjectShell";

export const dynamic = "force-dynamic";

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ projectId: string }>;
}) {
  const ctx = await getCustomerContext();
  if (!ctx) redirect("/login?workspace=1");
  const { projectId } = await params;

  const project = await requireProjectAccess(projectId, ctx.organizationId);
  if (!project) notFound();

  const displayIndustry =
    project.industry === "Other" && project.customIndustry
      ? project.customIndustry
      : project.industry;

  return (
    <ProjectShell
      projectId={project.id}
      projectName={project.name}
      industry={displayIndustry}
      status={project.status}
      answeredCount={project.answeredCount}
    >
      {children}
    </ProjectShell>
  );
}
