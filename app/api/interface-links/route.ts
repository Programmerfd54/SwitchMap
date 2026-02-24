import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Таблица interface_link отсутствует в текущей БД — возвращаем пустой список.
// Связи можно строить на основе lldp_cdp при необходимости.

export async function GET(_request: NextRequest) {
  return NextResponse.json([]);
}

export async function POST(_request: NextRequest) {
  return NextResponse.json(
    { message: "Функция отключена: таблица interface_link не используется в текущей БД" },
    { status: 501 }
  );
}
