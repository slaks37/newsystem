import { PromptsClient } from "@/components/workspace/PromptsClient";
export const dynamic = "force-dynamic";
export default async function PromptsPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  return <PromptsClient projectId={projectId} />;
}
