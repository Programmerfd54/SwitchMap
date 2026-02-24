import { NextRequest, NextResponse } from "next/server";
import { deleteInterface } from "@/lib/interface-data";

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
  const pkid = parseId(id);

  if (!pkid) {
    return NextResponse.json(
      { message: "Некорректный ID интерфейса" },
      { status: 400 }
    );
  }

  try {
    const deleted = await deleteInterface(pkid);
    if (!deleted) {
      return NextResponse.json(
        { message: "Интерфейс не найден" },
        { status: 404 }
      );
    }
    return NextResponse.json({ message: "Интерфейс удалён" });
  } catch (error: unknown) {
    const e = error as { code?: string };
    if (e?.code === "P2025") {
      return NextResponse.json(
        { message: "Интерфейс не найден" },
        { status: 404 }
      );
    }
    throw error;
  }
}
