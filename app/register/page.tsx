import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCustomerContext } from "@/lib/auth/customer";
import { AuthForm } from "@/components/workspace/AuthForm";

export const metadata = { title: "Register", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function RegisterPage() {
  const ctx = await getCustomerContext();
  if (ctx) redirect("/workspace");
  return (
    <Suspense fallback={<div className="min-h-screen bg-navy" />}>
      <AuthForm mode="register" />
    </Suspense>
  );
}
