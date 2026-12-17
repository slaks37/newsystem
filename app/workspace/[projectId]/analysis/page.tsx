import { AnalysisClient } from "@/components/workspace/AnalysisClient";
export const dynamic = "force-dynamic";
export default async function AnalysisPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  return <AnalysisClient projectId={projectId} />;
}
