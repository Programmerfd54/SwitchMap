import { NextRequest, NextResponse } from "next/server";
import {
  getTopology,
  saveTopology,
  updateNodePosition,
  addLink,
  removeLink,
  Topology,
} from "@/lib/topology-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const topology = await getTopology();
    return NextResponse.json(topology);
  } catch (error) {
    return NextResponse.json(
      { message: "Ошибка при получении топологии" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, data } = body;

    switch (action) {
      case "save":
        const saved = await saveTopology(data as Topology);
        return NextResponse.json(saved);

      case "updateNodePosition":
        const updated = await updateNodePosition(data.nodeId, data.position);
        return NextResponse.json(updated);

      case "addLink":
        const withLink = await addLink(data.source, data.target);
        return NextResponse.json(withLink);

      case "removeLink":
        const withoutLink = await removeLink(data.source, data.target);
        return NextResponse.json(withoutLink);

      default:
        return NextResponse.json(
          { message: "Неизвестное действие" },
          { status: 400 }
        );
    }
  } catch (error) {
    return NextResponse.json(
      { message: "Ошибка при обновлении топологии" },
      { status: 500 }
    );
  }
}
