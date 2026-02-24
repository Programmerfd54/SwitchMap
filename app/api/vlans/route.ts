import { NextRequest, NextResponse } from "next/server";
import { searchVlans, fetchAllVlans } from "@/lib/vlan-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim() ?? "";
  const limit = Math.min(
    parseInt(searchParams.get("limit") ?? "200", 10) || 200,
    500
  );

  if (!search) {
    const vlans = await fetchAllVlans(limit);
    return NextResponse.json(vlans);
  }

  const vlans = await searchVlans(search, limit);
  return NextResponse.json(vlans);
}
