import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Таблица device_config отсутствует в текущей БД — возвращаем конфиг по умолчанию (только чтение).

const defaultConfig = {
  id: "0",
  deviceId: "",
  snmpVersion: "2c",
  snmpCommunity: "public",
  snmpPort: 161,
  sshEnabled: false,
  sshPort: 22,
  telnetEnabled: false,
  telnetPort: 23,
  monitoringEnabled: true,
  backupInterval: 86400,
  lastBackupTime: null as number | null,
};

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

  if (!deviceId) {
    return NextResponse.json(
      { message: "Параметр deviceId обязателен" },
      { status: 400 }
    );
  }

  const id = parseId(deviceId);
  if (!id) {
    return NextResponse.json(
      { message: "Некорректный ID" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ...defaultConfig,
    deviceId: id.toString(),
  });
}

export async function PUT(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json(
      { message: "Некорректные данные" },
      { status: 400 }
    );
  }

  if (!body.deviceId) {
    return NextResponse.json(
      { message: "deviceId обязателен" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    id: "0",
    message: "Конфигурация не сохраняется: таблица device_config не используется в текущей БД",
  });
}
