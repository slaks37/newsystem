"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { QuickReachoutWidget } from "./QuickReachoutWidget";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isAppShell =
    pathname.startsWith("/workspace") ||
    pathname.startsWith("/admin") ||
    pathname === "/login" ||
    pathname === "/register";

  if (isAppShell) {
    return <>{children}</>;
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 pt-20">
        {children}
      </main>
      <Footer />
      <QuickReachoutWidget />
    </>
  );
}
