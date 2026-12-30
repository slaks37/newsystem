import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { getAnalyticsSummary } from "@/lib/analytics/ip-tracker";

const ALLOWED_ROLES = new Set([
  "SUPERADMIN",
  "CONTENT_MANAGER",
  "MARKETING_LEAD_MANAGER",
]);

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!ALLOWED_ROLES.has(user.role)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const rangeParam = req.nextUrl.searchParams.get("range") || "30";
    const range: number | "all" =
      rangeParam === "all"
        ? "all"
        : Math.min(365, Math.max(1, Number(rangeParam) || 30));

    const summary = await getAnalyticsSummary(range);
    return NextResponse.json({ summary });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Internal Server Error" },
      { status: 500 },
    );
  }
}
