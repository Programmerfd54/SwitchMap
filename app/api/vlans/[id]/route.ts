import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const parseId = (idParam: string) => {
  try {
    return BigInt(idParam);
  } catch {
    return null;
  }
};

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const vlanId = parseId(id);

  if (!vlanId) {
    return NextResponse.json(
      { message: "Некорректный ID VLAN" },
      { status: 400 }
    );
  }

  try {
    await prisma.vlan.delete({
      where: { id: vlanId },
    });
    return NextResponse.json({ message: "VLAN удалён" });
  } catch (error: unknown) {
    const prismaError = error as { code?: string };
    if (prismaError?.code === "P2025") {
      return NextResponse.json(
        { message: "VLAN не найден" },
        { status: 404 }
      );
    }
    if (prismaError?.code === "P2021") {
      return NextResponse.json(
        { message: "Таблица vlan недоступна" },
        { status: 503 }
      );
    }
    throw error;
  }
}
