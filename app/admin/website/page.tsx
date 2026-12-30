import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { getDatabase } from "@/lib/db";
import { ensureDatabaseInitialized } from "@/lib/db/init";
import { media } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import {
  DEFAULT_WEBSITE_CONFIG,
  getWebsiteConfig,
} from "@/lib/cms/site-config";
import { WebsiteStudio } from "@/components/admin/WebsiteStudio";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Website Studio — Logo, Robot, Bahasa, Menu, Footer & SEO",
};

export default async function AdminWebsitePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  if (!hasPermission(user.role, "site_settings:manage")) {
    return (
      <div className="ns-cms-card p-8 text-center">
        <h2 className="text-lg font-bold text-[#0a1531]">Akses Ditolak</h2>
        <p className="text-sm text-[#505e76] mt-1">
          Peran Anda ({user.role}) tidak memiliki izin untuk mengelola
          pengaturan tampilan website.
        </p>
      </div>
    );
  }

  const config = await getWebsiteConfig();

  let uploadedMedia: Array<{
    id: string;
    originalName: string;
    fileUrl: string;
    mimeType: string;
  }> = [];

  try {
    await ensureDatabaseInitialized();
    const db = getDatabase();
    uploadedMedia = await db
      .select({
        id: media.id,
        originalName: media.originalName,
        fileUrl: media.fileUrl,
        mimeType: media.mimeType,
      })
      .from(media)
      .orderBy(desc(media.createdAt))
      .limit(30);
  } catch {
    uploadedMedia = [];
  }

  return (
    <Suspense
      fallback={
        <div className="ns-cms-card p-8 text-sm text-[#505e76]">
          Memuat Website Studio…
        </div>
      }
    >
      <WebsiteStudio
        initialConfig={config}
        defaultConfig={DEFAULT_WEBSITE_CONFIG}
        mediaItems={uploadedMedia}
      />
    </Suspense>
  );
}
