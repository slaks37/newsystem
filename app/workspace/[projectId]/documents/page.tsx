import { DocumentsClient } from "@/components/workspace/DocumentsClient";
export const dynamic = "force-dynamic";
export default async function DocumentsPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  return <DocumentsClient projectId={projectId} />;
}
