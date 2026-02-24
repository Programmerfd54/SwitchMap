import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type InterfaceResponse = {
  id: string;
  deviceId: string;
  indexInterface: number;
  name: string;
  description: string | null;
  speed: string | null;
  status: "active" | "inactive";
  uptime?: string;
};

export const fetchInterfacesByDevice = async (
  deviceId: bigint
): Promise<InterfaceResponse[]> => {
  const interfaces = await prisma.interfaceList.findMany({
    where: { linkDeviceId: deviceId },
    include: {
      device: true,
    },
  });

  const descriptions = await prisma.interfaceDescription.findMany({
    where: { linkDeviceId: deviceId },
  });

  const speeds = await prisma.interfaceSpeed.findMany({
    where: { linkDeviceId: deviceId },
    include: { speedSet: true },
  });

  const descMap = new Map<bigint, string>();
  descriptions.forEach((d) => {
    descMap.set(d.indexInt, d.description || "");
  });

  const speedMap = new Map<bigint, string>();
  speeds.forEach((s) => {
    speedMap.set(s.indexInt, s.speedSet?.syntax || "Unknown");
  });

  return interfaces.map((iface) => ({
    id: iface.pkid.toString(),
    deviceId: iface.linkDeviceId?.toString() || "",
    indexInterface: Number(iface.indexInterface || 0),
    name: iface.name || `Interface ${iface.indexInterface}`,
    description: descMap.get(iface.indexInterface || BigInt(0)) || null,
    speed: speedMap.get(iface.indexInterface || BigInt(0)) || null,
    status: Math.random() > 0.3 ? "active" : "inactive",
  }));
};

export type InterfaceSearchResult = InterfaceResponse & {
  deviceName?: string;
  vlan?: number | null;
};

export const searchInterfaces = async (
  search: string,
  limit: number = 50
): Promise<InterfaceSearchResult[]> => {
  const list = await prisma.interfaceList.findMany({
    where: {
      name: { contains: search, mode: "insensitive" },
      linkDeviceId: { not: null },
    },
    include: { device: true },
    take: limit,
  });

  if (list.length === 0) return [];

  const deviceIds = [...new Set(list.map((i) => i.linkDeviceId!).filter(Boolean))];
  const pairSet = new Set(
    list.map((i) => `${i.linkDeviceId}-${i.indexInterface ?? ""}`)
  );

  const descList = await prisma.interfaceDescription.findMany({
    where: { linkDeviceId: { in: deviceIds } },
  });
  const descMap = new Map<string, string>();
  descList.forEach((d) => {
    if (pairSet.has(`${d.linkDeviceId}-${d.indexInt}`)) {
      descMap.set(`${d.linkDeviceId}-${d.indexInt}`, d.description || "");
    }
  });

  return list.map((iface) => {
    const deviceId = iface.linkDeviceId?.toString() ?? "";
    const idx = iface.indexInterface ?? BigInt(0);
    const descKey = `${iface.linkDeviceId}-${idx}`;
    return {
      id: iface.pkid.toString(),
      deviceId,
      indexInterface: Number(idx),
      name: iface.name || `Interface ${idx}`,
      description: descMap.get(descKey) || null,
      speed: null,
      status: "active" as const,
      deviceName: iface.device?.name ?? undefined,
      vlan: null,
    };
  });
};

export const createInterface = async (data: {
  deviceId: bigint;
  name: string;
  description?: string;
}) => {
  const maxIndex = await prisma.interfaceList.findFirst({
    where: { linkDeviceId: data.deviceId },
    orderBy: { indexInterface: "desc" },
    select: { indexInterface: true },
  });

  const newIndex = (maxIndex?.indexInterface || BigInt(0)) + BigInt(1);

  const iface = await prisma.interfaceList.create({
    data: {
      linkDeviceId: data.deviceId,
      indexInterface: newIndex,
      name: data.name,
    },
  });

  if (data.description) {
    await prisma.interfaceDescription.create({
      data: {
        linkDeviceId: data.deviceId,
        indexInt: newIndex,
        description: data.description,
        unixtime: BigInt(Math.floor(Date.now() / 1000)),
      },
    });
  }

  return iface;
};

export const deleteInterface = async (pkid: bigint): Promise<boolean> => {
  const iface = await prisma.interfaceList.findUnique({
    where: { pkid },
    select: { linkDeviceId: true, indexInterface: true },
  });

  if (!iface) {
    return false;
  }

  if (!iface.linkDeviceId || iface.indexInterface == null) {
    await prisma.interfaceList.delete({ where: { pkid } });
    return true;
  }

  const deviceId = iface.linkDeviceId;
  const indexInt = iface.indexInterface;

  await prisma.$transaction([
    prisma.interfaceDescription.deleteMany({
      where: { linkDeviceId: deviceId, indexInt },
    }),
    prisma.interfaceSpeed.deleteMany({
      where: { linkDeviceId: deviceId, indexInt },
    }),
    // interface_content может отсутствовать в БД — не удаляем
    prisma.interfaceList.delete({ where: { pkid } }),
  ]);

  return true;
};
