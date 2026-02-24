import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { interfaceSchema } from "@/lib/interface-schema";
import {
  fetchInterfacesByDevice,
  searchInterfaces,
  createInterface,
} from "@/lib/interface-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const parseId = (idParam: string) => {
  try {
    return BigInt(idParam);
  } catch {
    return null;
  }
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const deviceId = searchParams.get("deviceId");
  const search = searchParams.get("search");
  const limit = Math.min(
    parseInt(searchParams.get("limit") ?? "50", 10) || 50,
    100
  );

  if (search?.trim()) {
    const interfaces = await searchInterfaces(search.trim(), limit);
    return NextResponse.json(interfaces);
  }

  if (!deviceId) {
    return NextResponse.json(
      { message: "Укажите deviceId или search" },
      { status: 400 }
    );
  }

  const id = parseId(deviceId);
  if (!id) {
    return NextResponse.json(
      { message: "Некорректный ID устройства" },
      { status: 400 }
    );
  }

  const interfaces = await fetchInterfacesByDevice(id);
  return NextResponse.json(interfaces);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json(
      { message: "Некорректные данные" },
      { status: 400 }
    );
  }

  const deviceId = body.deviceId;
  if (!deviceId) {
    return NextResponse.json(
      { message: "deviceId обязателен" },
      { status: 400 }
    );
  }

  const parsed = interfaceSchema.safeParse({
    name: body.name,
    description: body.description,
    speed: body.speed,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "Некорректные данные" },
      { status: 400 }
    );
  }

  const id = parseId(deviceId);
  if (!id) {
    return NextResponse.json(
      { message: "Некорректный ID устройства" },
      { status: 400 }
    );
  }

  const device = await prisma.device.findUnique({ where: { id } });
  if (!device) {
    return NextResponse.json(
      { message: "Устройство не найдено" },
      { status: 404 }
    );
  }

  const iface = await createInterface({
    deviceId: id,
    name: parsed.data.name,
    description: parsed.data.description || undefined,
  });

  return NextResponse.json({
    id: iface.pkid.toString(),
  });
}
