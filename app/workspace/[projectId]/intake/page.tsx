import React from "react";
import { IntakeWizardClient } from "@/components/workspace/IntakeWizardClient";

export const dynamic = "force-dynamic";

export default async function IntakePage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  return <IntakeWizardClient projectId={projectId} />;
}
