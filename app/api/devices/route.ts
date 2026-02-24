import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { deviceSchema } from "@/lib/device-schema";
import {
  fetchDevices,
  searchDevices,
  prepareDeviceInput,
} from "@/lib/device-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search");

  let devices;

  if (search) {
    devices = await searchDevices(search);
  } else {
    devices = await fetchDevices();
  }

  return NextResponse.json(devices);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json(
      { message: "Некорректные данные" },
      { status: 400 }
    );
  }

  const parsed = deviceSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "Некорректные данные" },
      { status: 400 }
    );
  }

  const data = parsed.data;

  const existing = await prisma.device.findFirst({
    where: {
      OR: [{ name: data.name }, { ip: data.ip }],
    },
  });

  if (existing) {
    return NextResponse.json(
      { message: "Устройство с таким именем или IP уже существует" },
      { status: 409 }
    );
  }

  const deviceInput = await prepareDeviceInput({
    name: data.name,
    ip: data.ip,
    type: data.type,
    vendor: data.vendor || null,
    description: data.description || null,
    location: data.location || null,
    active: data.active,
  });

  const created = await prisma.device.create({
    data: deviceInput,
    include: { vendor: true },
  });

  return NextResponse.json({
    id: created.id.toString(),
  });
}
