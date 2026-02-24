import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type DeviceResponse = {
  id: string;
  name: string;
  ip: string;
  ip_address: string;
  type: string;
  vendor: string | null;
  description: string | null;
  location: string | null;
  active: boolean;
  status: "online" | "offline" | "warning";
  total_ports: number;
  active_ports: number;
  monitoring_enabled: boolean;
  snmp_enabled: boolean;
  ssh_enabled: boolean;
};

const normalizeType = (rawType?: string | null, name?: string | null) => {
  const type = (rawType || "").toLowerCase();
  const deviceName = (name || "").toLowerCase();

  if (type.includes("fire") || deviceName.includes("fw") || deviceName.includes("fire")) {
    return "firewall";
  }

  if (type === "r" || type.includes("router")) {
    return "router";
  }

  if (type.includes("access") || type.includes("ap") || deviceName.includes("wifi")) {
    return "access-point";
  }

  if (type.includes("server") || deviceName.includes("server") || deviceName.includes("srv")) {
    return "server";
  }

  if (type === "l2" || type === "l3" || type.includes("switch") || deviceName.includes("sw")) {
    return "switch";
  }

  if (type.includes("access-point")) {
    return "access-point";
  }

  return "switch";
};

const normalizeDbType = (rawType?: string | null) => {
  if (!rawType) return null;
  return rawType.replace(/_/g, "-");
};

const toBool = (value: bigint | number | null | undefined) => {
  if (value === null || value === undefined) return false;
  if (typeof value === "bigint") return Number(value) > 0;
  return value > 0;
};

const formatDevice = (
  device: {
    id: bigint;
    name: string | null;
    ip: string | null;
    type: string | null;
    description: string | null;
    memos: string | null;
    active: bigint | null;
    vendor?: { name: string | null } | null;
  },
  counts: { total: number; active: number }
): DeviceResponse => {
  const isActive = toBool(device.active);
  const type = normalizeType(device.type, device.name);

  return {
    id: device.id.toString(),
    name: device.name || "Unnamed",
    ip: device.ip || "",
    ip_address: device.ip || "",
    type,
    vendor: device.vendor?.name || null,
    description: device.description || null,
    location: device.memos || null,
    active: isActive,
    status: isActive ? "online" : "offline",
    total_ports: counts.total,
    active_ports: counts.active,
    monitoring_enabled: isActive,
    snmp_enabled: isActive,
    ssh_enabled: isActive,
  };
};

const getPortCounts = async () => {
  const totalRows = await prisma.$queryRaw<
    { link_device_id: bigint; total: bigint }[]
  >(Prisma.sql`
    SELECT link_device_id, COUNT(*)::bigint AS total
    FROM switchmap.interface_list
    GROUP BY link_device_id
  `);

  const activeRows = await prisma.$queryRaw<
    { link_device_id: bigint; active: bigint }[]
  >(Prisma.sql`
    SELECT link_device_id, COUNT(DISTINCT "interface-index")::bigint AS active
    FROM switchmap.link_mac_int
    GROUP BY link_device_id
  `);

  const totalMap = new Map<string, number>();
  const activeMap = new Map<string, number>();

  totalRows.forEach((row) => {
    totalMap.set(row.link_device_id.toString(), Number(row.total));
  });

  activeRows.forEach((row) => {
    activeMap.set(row.link_device_id.toString(), Number(row.active));
  });

  return { totalMap, activeMap };
};

export const fetchDevices = async (): Promise<DeviceResponse[]> => {
  const [devices, counts] = await Promise.all([
    prisma.device.findMany({
      include: { vendor: true },
      orderBy: { id: "asc" },
    }),
    getPortCounts(),
  ]);

  return devices.map((device) => {
    const id = device.id.toString();
    return formatDevice(device, {
      total: counts.totalMap.get(id) || 0,
      active: counts.activeMap.get(id) || 0,
    });
  });
};

export const searchDevices = async (
  search: string
): Promise<DeviceResponse[]> => {
  const [devices, counts] = await Promise.all([
    prisma.device.findMany({
      where: {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { ip: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
          { type: { contains: search, mode: "insensitive" } },
          { vendor: { name: { contains: search, mode: "insensitive" } } },
        ],
      },
      include: { vendor: true },
      take: 50,
    }),
    getPortCounts(),
  ]);

  return devices.map((device) => {
    const id = device.id.toString();
    return formatDevice(device, {
      total: counts.totalMap.get(id) || 0,
      active: counts.activeMap.get(id) || 0,
    });
  });
};

export const fetchDeviceById = async (id: bigint): Promise<DeviceResponse | null> => {
  const [device, counts] = await Promise.all([
    prisma.device.findUnique({
      where: { id },
      include: { vendor: true },
    }),
    getPortCounts(),
  ]);

  if (!device) return null;

  const deviceId = device.id.toString();
  return formatDevice(device, {
    total: counts.totalMap.get(deviceId) || 0,
    active: counts.activeMap.get(deviceId) || 0,
  });
};

export const prepareDeviceInput = async (data: {
  name: string;
  ip: string;
  type?: string | null;
  vendor?: string | null;
  description?: string | null;
  location?: string | null;
  active?: boolean;
}) => {
  const vendorName = data.vendor?.trim().toLowerCase();
  let vendorId: bigint | null = null;

  if (vendorName) {
    const existingVendor = await prisma.vendor.findFirst({
      where: { name: vendorName },
    });

    if (existingVendor) {
      vendorId = existingVendor.id;
    } else {
      const createdVendor = await prisma.vendor.create({
        data: { name: vendorName },
      });
      vendorId = createdVendor.id;
    }
  }

  return {
    name: data.name.trim(),
    ip: data.ip.trim(),
    type: normalizeDbType(data.type),
    vendorId,
    description: data.description || null,
    memos: data.location || null,
    active: data.active ? BigInt(1) : BigInt(0),
  };
};
