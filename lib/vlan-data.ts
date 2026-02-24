import { prisma } from "@/lib/prisma";

export type VlanSearchResult = {
  id: string;
  vlan_id: number;
  name: string | null;
  description: string | null;
  device_count: number;
  deviceId?: string;
  deviceName?: string;
};

export async function fetchAllVlans(limit: number = 200): Promise<VlanSearchResult[]> {
  try {
    const rows = await prisma.vlan.findMany({
      include: { device: true },
      take: limit,
      orderBy: { numberVlan: "asc" },
    });

  const deviceIds = [...new Set(rows.map((r) => r.linkDeviceId).filter((id): id is bigint => id != null))];
  const countMap = new Map<string, number>();
  if (deviceIds.length > 0) {
    const counts = await prisma.vlan.groupBy({
      by: ["linkDeviceId"],
      where: { linkDeviceId: { in: deviceIds } },
      _count: true,
    });
    counts.forEach((c) => {
      if (c.linkDeviceId != null)
        countMap.set(c.linkDeviceId.toString(), c._count);
    });
  }

  return rows.map((v) => ({
    id: v.id.toString(),
    vlan_id: Number(v.numberVlan ?? 0),
    name: v.nameVlan ?? null,
    description: null,
    device_count: v.linkDeviceId
      ? countMap.get(v.linkDeviceId.toString()) ?? 0
      : 0,
    deviceId: v.linkDeviceId?.toString(),
    deviceName: v.device?.name ?? undefined,
  }));
  } catch (error: unknown) {
    const e = error as { code?: string };
    if (e?.code === "P2021") return [];
    throw error;
  }
}

export async function searchVlans(
  search: string,
  limit: number = 50
): Promise<VlanSearchResult[]> {
  const term = search.trim();
  const isNum = /^\d+$/.test(term);
  const num = isNum ? BigInt(term) : null;

  const orConditions: { numberVlan?: bigint; nameVlan?: { contains: string; mode: "insensitive" } }[] = [
    { nameVlan: { contains: term, mode: "insensitive" } },
  ];
  if (num !== null) orConditions.push({ numberVlan: num });

  try {
    const rows = await prisma.vlan.findMany({
      where: { OR: orConditions },
      include: { device: true },
      take: limit,
    });

  const deviceIds = [...new Set(rows.map((r) => r.linkDeviceId).filter((id): id is bigint => id != null))];
  const countMap = new Map<string, number>();
  if (deviceIds.length > 0) {
    const counts = await prisma.vlan.groupBy({
      by: ["linkDeviceId"],
      where: { linkDeviceId: { in: deviceIds } },
      _count: true,
    });
    counts.forEach((c) => {
      if (c.linkDeviceId != null)
        countMap.set(c.linkDeviceId.toString(), c._count);
    });
  }

  return rows.map((v) => ({
    id: v.id.toString(),
    vlan_id: Number(v.numberVlan ?? 0),
    name: v.nameVlan ?? null,
    description: null,
    device_count: v.linkDeviceId
      ? countMap.get(v.linkDeviceId.toString()) ?? 0
      : 0,
    deviceId: v.linkDeviceId?.toString(),
    deviceName: v.device?.name ?? undefined,
  }));
  } catch (error: unknown) {
    const e = error as { code?: string };
    if (e?.code === "P2021") return [];
    throw error;
  }
}
