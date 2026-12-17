import { NextResponse } from "next/server";
import { getCustomerContext } from "@/lib/auth/customer";

export async function GET() {
  const ctx = await getCustomerContext();
  if (!ctx) {
    return NextResponse.json({ user: null });
  }
  return NextResponse.json({
    user: {
      id: ctx.userId,
      email: ctx.email,
      name: ctx.name,
      role: ctx.user.role,
      organizationId: ctx.organizationId,
      organizationName: ctx.organizationName,
      isDemo: ctx.isDemo,
    },
  });
}
