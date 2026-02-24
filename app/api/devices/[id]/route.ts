import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { deviceSchema } from "@/lib/device-schema";
import { fetchDeviceById, prepareDeviceInput } from "@/lib/device-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const parseId = (idParam: string) => {
  try {
    return BigInt(idParam);
  } catch {
    return null;
  }
};

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const id = parseId(resolvedParams.id);

  if (!id) {
    return NextResponse.json({ message: "Некорректный ID" }, { status: 400 });
  }

  const device = await fetchDeviceById(id);

  if (!device) {
    return NextResponse.json({ message: "Устройство не найдено" }, { status: 404 });
  }

  return NextResponse.json(device);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const id = parseId(resolvedParams.id);

  if (!id) {
    return NextResponse.json({ message: "Некорректный ID" }, { status: 400 });
  }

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

  const duplicate = await prisma.device.findFirst({
    where: {
      id: { not: id },
      OR: [{ name: data.name }, { ip: data.ip }],
    },
  });

  if (duplicate) {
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

  await prisma.device.update({
    where: { id },
    data: deviceInput,
  });

  return NextResponse.json({ success: true });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const id = parseId(resolvedParams.id);

  if (!id) {
    return NextResponse.json({ message: "Некорректный ID" }, { status: 400 });
  }

  try {
    await prisma.device.delete({
      where: { id },
    });
    return NextResponse.json({ message: "Устройство удалено" });
  } catch (error: unknown) {
    const e = error as { code?: string };
    if (e?.code === "P2025") {
      return NextResponse.json(
        { message: "Устройство не найдено" },
        { status: 404 }
      );
    }
    if (e?.code === "P2003") {
      return NextResponse.json(
        { message: "Сначала удалите связанные интерфейсы и VLAN" },
        { status: 409 }
      );
    }
    throw error;
  }
}
