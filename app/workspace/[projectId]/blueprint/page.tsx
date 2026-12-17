import { BlueprintClient } from "@/components/workspace/BlueprintClient";
export const dynamic = "force-dynamic";
export default async function BlueprintPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  return <BlueprintClient projectId={projectId} />;
}
