import React from "react";
import { redirect } from "next/navigation";
import { getCustomerContext } from "@/lib/auth/customer";
import { WorkspaceShell } from "@/components/workspace/WorkspaceShell";

export const dynamic = "force-dynamic";

export const metadata = {
  title: {
    template: "%s | NewSystem Workspace",
    default: "Workspace | NewSystem",
  },
  robots: { index: false, follow: false },
};

export default async function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctx = await getCustomerContext();
  if (!ctx) {
    redirect("/login?workspace=1");
  }

  return (
    <WorkspaceShell
      userName={ctx.name}
      userEmail={ctx.email}
      organizationName={ctx.organizationName}
      role={ctx.user.role}
      isDemo={ctx.isDemo}
    >
      {children}
    </WorkspaceShell>
  );
}
