import { NextRequest, NextResponse } from "next/server";
import { fetchRecentEvents, getDeviceStats } from "@/lib/event-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get("limit") || "10", 10);

  const events = await fetchRecentEvents(Math.min(limit, 100));
  const stats = await getDeviceStats();

  return NextResponse.json({
    events,
    stats,
  });
}
