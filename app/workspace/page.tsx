import React, { Suspense } from "react";
import { WorkspaceDashboardClient } from "@/components/workspace/WorkspaceDashboardClient";

export const dynamic = "force-dynamic";

export default function WorkspacePage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-slate-500">Loading workspace…</div>}>
      <WorkspaceDashboardClient />
    </Suspense>
  );
}
