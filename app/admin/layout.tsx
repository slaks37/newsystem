import React, { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import "./admin.css";

export const metadata = {
  title: {
    template: "%s | NewSystem CMS",
    default: "Admin Portal | NewSystem CMS",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, websiteConfig] = await Promise.all([
    getCurrentUser(),
    getWebsiteConfig(),
  ]);

  if (!user) {
    return <div className="ns-cms-root min-h-screen">{children}</div>;
  }

  // Customers are strictly isolated to /workspace and cannot access internal admin portal
  if (user.role === "CUSTOMER") {
    redirect("/workspace");
  }

  return (
    <div className="ns-cms-root flex flex-col lg:flex-row min-h-screen">
      <Suspense fallback={<aside className="hidden lg:block w-72 bg-white border-r border-[#e6ebf5]" />}>
        <AdminSidebar
          user={user}
          branding={websiteConfig.branding}
          autoDetectByIp={websiteConfig.language.autoDetectByIp}
        />
      </Suspense>
      <main className="flex-1 min-w-0 overflow-y-auto lg:max-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
}
