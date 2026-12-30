import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import {
  DEFAULT_WEBSITE_CONFIG,
  getWebsiteConfig,
  saveWebsiteConfig,
} from "@/lib/cms/site-config";
import { looksSensitive } from "@/lib/cms/provider";
import { verifySameOrigin } from "@/lib/security/http";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!hasPermission(user.role, "site_settings:manage")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const config = await getWebsiteConfig();
    return NextResponse.json({
      config,
      defaults: DEFAULT_WEBSITE_CONFIG,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const csrf = verifySameOrigin(req);
    if (!csrf.ok) {
      return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
    }

    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!hasPermission(user.role, "site_settings:manage")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const payload = body?.config ?? body;

    if (looksSensitive(JSON.stringify(payload))) {
      return NextResponse.json(
        {
          error:
            "Terdeteksi pola rahasia/API key pada teks konfigurasi. Hapus kredensial sensitif sebelum menyimpan.",
        },
        { status: 400 },
      );
    }

    const saved = await saveWebsiteConfig(payload, {
      userId: user.userId,
      email: user.email,
    });

    revalidatePath("/", "layout");

    return NextResponse.json({ success: true, config: saved });
  } catch (err: unknown) {
    const msg =
      err instanceof Error ? err.message : "Gagal menyimpan konfigurasi website";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
