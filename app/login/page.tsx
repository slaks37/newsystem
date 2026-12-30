import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCustomerContext } from "@/lib/auth/customer";
import { AuthForm } from "@/components/workspace/AuthForm";

export const metadata = { title: "Login", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function LoginPage({searchParams}:{searchParams:Promise<{workspace?:string}>}) {
  if((await searchParams).workspace!=="1")redirect("/ai-agents-toolkit");
  const ctx = await getCustomerContext();
  if (ctx) redirect("/workspace");
  return (
    <Suspense fallback={<div className="min-h-screen bg-navy" />}>
      <AuthForm mode="login" />
    </Suspense>
  );
}
