import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type EventResponse = {
  id: string;
  deviceId: string;
  deviceName: string;
  type: "success" | "warning" | "error" | "info";
  severity: "critical" | "warning" | "info";
  message: string;
  timestamp: string;
  timestampUnix: number;
};

// Генерирует события на основе данных из БД
export const fetchRecentEvents = async (limit: number = 10): Promise<EventResponse[]> => {
  // Получаем последние устройства
  const devices = await prisma.device.findMany({
    take: limit * 2,
    orderBy: { id: "desc" },
  });

  // Получаем последние записи из ARP таблицы (как индикатор активности)
  const arpEntries = await prisma.arpList.findMany({
    take: limit,
    orderBy: { unixtime: "desc" },
    include: { device: true },
  });

  const events: EventResponse[] = arpEntries.map((entry) => {
    const timestamp = entry.unixtime ? Number(entry.unixtime) * 1000 : Date.now();
    const now = Date.now();
    const diffMs = now - timestamp;
    const diffMinutes = Math.floor(diffMs / 60000);

    let timeStr = "Недавно";
    if (diffMinutes < 1) timeStr = "Только что";
    else if (diffMinutes < 60) timeStr = `${diffMinutes}м назад`;
    else if (diffMinutes < 1440) timeStr = `${Math.floor(diffMinutes / 60)}ч назад`;

    return {
      id: `event-${entry.id}`,
      deviceId: entry.linkDeviceId.toString(),
      deviceName: entry.device?.name || "Unknown",
      type: "info",
      severity: "info",
      message: `ARP запись: ${entry.ip} → ${entry.mac}`,
      timestamp: timeStr,
      timestampUnix: Math.floor(timestamp / 1000),
    };
  });

  // Добавляем события о статусе устройств
  devices.forEach((device, index) => {
    if (index >= limit - events.length) return;

    const isActive = device.active && device.active > BigInt(0);
    events.push({
      id: `device-${device.id}`,
      deviceId: device.id.toString(),
      deviceName: device.name || "Unknown",
      type: isActive ? "success" : "error",
      severity: isActive ? "info" : "critical",
      message: isActive ? "Устройство активно" : "Устройство недоступно",
      timestamp: "Недавно",
      timestampUnix: Math.floor(Date.now() / 1000),
    });
  });

  return events.slice(0, limit);
};

export const fetchEventsByDevice = async (
  deviceId: bigint,
  limit: number = 50
): Promise<EventResponse[]> => {
  const device = await prisma.device.findUnique({
    where: { id: deviceId },
  });

  if (!device) return [];

  const arpEntries = await prisma.arpList.findMany({
    where: { linkDeviceId: deviceId },
    take: limit,
    orderBy: { unixtime: "desc" },
  });

  return arpEntries.map((entry) => {
    const timestamp = entry.unixtime ? Number(entry.unixtime) * 1000 : Date.now();
    const now = Date.now();
    const diffMs = now - timestamp;
    const diffMinutes = Math.floor(diffMs / 60000);

    let timeStr = "Недавно";
    if (diffMinutes < 1) timeStr = "Только что";
    else if (diffMinutes < 60) timeStr = `${diffMinutes}м назад`;
    else if (diffMinutes < 1440) timeStr = `${Math.floor(diffMinutes / 60)}ч назад`;

    return {
      id: `event-${entry.id}`,
      deviceId: entry.linkDeviceId.toString(),
      deviceName: device.name || "Unknown",
      type: "info",
      severity: "info",
      message: `ARP: ${entry.ip} → ${entry.mac}`,
      timestamp: timeStr,
      timestampUnix: Math.floor(timestamp / 1000),
    };
  });
};

export const getDeviceStats = async () => {
  const total = await prisma.device.count();
  const active = await prisma.device.count({
    where: { active: { gt: BigInt(0) } },
  });

  return {
    total,
    active,
    inactive: total - active,
  };
};
