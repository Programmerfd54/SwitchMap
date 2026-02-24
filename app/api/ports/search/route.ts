import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const IP_LIKE_REGEX = /^[0-9.]+$/;
const MAC_LIKE_REGEX = /^[0-9a-fA-F:.-]+$/;

const SPEED_LABELS: Record<string, string> = {
  speed10: "10 Mbps",
  speed100: "100 Mbps",
  speed1000: "1 Gbps",
  speed2500: "2.5 Gbps",
  speed5000: "5 Gbps",
  speed10000: "10 Gbps",
  speed12000: "12 Gbps",
  speed20000: "20 Gbps",
  speed25000: "25 Gbps",
  speed40000: "40 Gbps",
  speed48000: "48 Gbps",
  speed50000: "50 Gbps",
  speed100000: "100 Gbps",
  speed200000: "200 Gbps",
  speed400000: "400 Gbps",
  other: "auto",
};

type RawPortRow = {
  device_id: bigint;
  device_name: string | null;
  device_ip: string | null;
  port_name: string | null;
  port_description: string | null;
  ip_address: string | null;
  dns_name: string | null;
  mac_address: string | null;
  speed_syntax: string | null;
};

const normalizeMacSearch = (input: string) =>
  input.toLowerCase().replace(/[^0-9a-f]/g, "");

const formatSpeed = (syntax: string | null) => {
  if (!syntax) return "auto";
  return SPEED_LABELS[syntax] || syntax;
};

const uniqueByKey = (rows: RawPortRow[]) => {
  const seen = new Set<string>();
  const output: RawPortRow[] = [];

  rows.forEach((row) => {
    const key = [
      row.device_id?.toString() || "device",
      row.port_name || "port",
      row.mac_address || row.ip_address || row.dns_name || "na",
    ].join(":");

    if (seen.has(key)) return;
    seen.add(key);
    output.push(row);
  });

  return output;
};

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim() || "";
  const limitParam = Number(request.nextUrl.searchParams.get("limit") || 50);
  const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 200) : 50;

  if (!q) {
    return NextResponse.json([]);
  }

  const isIpLike = IP_LIKE_REGEX.test(q);
  const isMacLike = MAC_LIKE_REGEX.test(q) && /[a-fA-F0-9]{2}/.test(q);

  let rows: RawPortRow[] = [];

  if (isIpLike) {
    const ipPattern = `${q}%`;

    rows = await prisma.$queryRaw<RawPortRow[]>(Prisma.sql`
      SELECT
        d.id AS device_id,
        d.name AS device_name,
        d.ip AS device_ip,
        il.name AS port_name,
        idesc.description AS port_description,
        al.ip AS ip_address,
        dl.dns AS dns_name,
        ml.mac_hex AS mac_address,
        hs.syntax AS speed_syntax
      FROM switchmap.arp_list al
      JOIN switchmap.mac_list ml
        ON ml.mac_hex = al.mac
       AND ml.link_device_id = al.link_device_id
      JOIN switchmap.link_mac_int lmi
        ON lmi.link_device_id = ml.link_device_id
       AND lmi."mac-address-gr" = ml.mac_gr
      JOIN switchmap.interface_list il
        ON il.link_device_id = lmi.link_device_id
       AND il.index_interface = lmi."interface-index"
      JOIN switchmap.device d
        ON d.id = il.link_device_id
      LEFT JOIN switchmap.interface_description idesc
        ON idesc.link_device_id = il.link_device_id
       AND idesc.index_int = il.index_interface
      LEFT JOIN switchmap.interface_speed ispeed
        ON ispeed.link_device_id = il.link_device_id
       AND ispeed.index_int = il.index_interface
      LEFT JOIN switchmap.hwethernetspeedset hs
        ON hs.id = ispeed.speed
      LEFT JOIN switchmap.dns_list dl
        ON dl.ip = al.ip
      WHERE al.ip LIKE ${ipPattern}
      LIMIT ${limit}
    `);
  } else if (isMacLike) {
    const macPattern = `${normalizeMacSearch(q)}%`;

    if (!macPattern || macPattern.length < 2) {
      return NextResponse.json([]);
    }

    rows = await prisma.$queryRaw<RawPortRow[]>(Prisma.sql`
      SELECT
        d.id AS device_id,
        d.name AS device_name,
        d.ip AS device_ip,
        il.name AS port_name,
        idesc.description AS port_description,
        al.ip AS ip_address,
        dl.dns AS dns_name,
        ml.mac_hex AS mac_address,
        hs.syntax AS speed_syntax
      FROM switchmap.mac_list ml
      JOIN switchmap.link_mac_int lmi
        ON lmi.link_device_id = ml.link_device_id
       AND lmi."mac-address-gr" = ml.mac_gr
      JOIN switchmap.interface_list il
        ON il.link_device_id = lmi.link_device_id
       AND il.index_interface = lmi."interface-index"
      JOIN switchmap.device d
        ON d.id = il.link_device_id
      LEFT JOIN switchmap.interface_description idesc
        ON idesc.link_device_id = il.link_device_id
       AND idesc.index_int = il.index_interface
      LEFT JOIN switchmap.interface_speed ispeed
        ON ispeed.link_device_id = il.link_device_id
       AND ispeed.index_int = il.index_interface
      LEFT JOIN switchmap.hwethernetspeedset hs
        ON hs.id = ispeed.speed
      LEFT JOIN switchmap.arp_list al
        ON al.mac = ml.mac_hex
       AND al.link_device_id = ml.link_device_id
      LEFT JOIN switchmap.dns_list dl
        ON dl.ip = al.ip
      WHERE replace(replace(lower(ml.mac_hex), ':', ''), '-', '') LIKE ${macPattern}
      LIMIT ${limit}
    `);
  } else {
    const pattern = `%${q}%`;

    const dnsRows = await prisma.$queryRaw<RawPortRow[]>(Prisma.sql`
      SELECT DISTINCT ON (d.id, il.index_interface)
        d.id AS device_id,
        d.name AS device_name,
        d.ip AS device_ip,
        il.name AS port_name,
        idesc.description AS port_description,
        al.ip AS ip_address,
        dl.dns AS dns_name,
        ml.mac_hex AS mac_address,
        hs.syntax AS speed_syntax
      FROM switchmap.dns_list dl
      LEFT JOIN switchmap.arp_list al
        ON al.ip = dl.ip
      LEFT JOIN switchmap.mac_list ml
        ON ml.mac_hex = al.mac
       AND ml.link_device_id = al.link_device_id
      LEFT JOIN switchmap.link_mac_int lmi
        ON lmi.link_device_id = ml.link_device_id
       AND lmi."mac-address-gr" = ml.mac_gr
      LEFT JOIN switchmap.interface_list il
        ON il.link_device_id = lmi.link_device_id
       AND il.index_interface = lmi."interface-index"
      LEFT JOIN switchmap.device d
        ON d.id = il.link_device_id
      LEFT JOIN switchmap.interface_description idesc
        ON idesc.link_device_id = il.link_device_id
       AND idesc.index_int = il.index_interface
      LEFT JOIN switchmap.interface_speed ispeed
        ON ispeed.link_device_id = il.link_device_id
       AND ispeed.index_int = il.index_interface
      LEFT JOIN switchmap.hwethernetspeedset hs
        ON hs.id = ispeed.speed
      WHERE (dl.dns ILIKE ${pattern} OR dl.dnsshort ILIKE ${pattern})
        AND d.id IS NOT NULL
      ORDER BY d.id, il.index_interface, al.unixtime DESC NULLS LAST
      LIMIT ${limit}
    `);

    const descRows = await prisma.$queryRaw<RawPortRow[]>(Prisma.sql`
      SELECT DISTINCT ON (d.id, il.index_interface)
        d.id AS device_id,
        d.name AS device_name,
        d.ip AS device_ip,
        il.name AS port_name,
        idesc.description AS port_description,
        al.ip AS ip_address,
        dl.dns AS dns_name,
        ml.mac_hex AS mac_address,
        hs.syntax AS speed_syntax
      FROM switchmap.interface_description idesc
      JOIN switchmap.interface_list il
        ON il.link_device_id = idesc.link_device_id
       AND il.index_interface = idesc.index_int
      JOIN switchmap.device d
        ON d.id = il.link_device_id
      LEFT JOIN switchmap.interface_speed ispeed
        ON ispeed.link_device_id = il.link_device_id
       AND ispeed.index_int = il.index_interface
      LEFT JOIN switchmap.hwethernetspeedset hs
        ON hs.id = ispeed.speed
      LEFT JOIN switchmap.link_mac_int lmi
        ON lmi.link_device_id = il.link_device_id
       AND lmi."interface-index" = il.index_interface
      LEFT JOIN switchmap.mac_list ml
        ON ml.link_device_id = il.link_device_id
       AND ml.mac_gr = lmi."mac-address-gr"
      LEFT JOIN switchmap.arp_list al
        ON al.mac = ml.mac_hex
       AND al.link_device_id = il.link_device_id
      LEFT JOIN switchmap.dns_list dl
        ON dl.ip = al.ip
      WHERE idesc.description ILIKE ${pattern}
         OR il.name ILIKE ${pattern}
      ORDER BY d.id, il.index_interface, al.unixtime DESC NULLS LAST
      LIMIT ${limit}
    `);

    rows = uniqueByKey([...dnsRows, ...descRows]);
  }

  const results = rows.map((row) => {
    const status = row.mac_address || row.ip_address ? "Active" : "Inactive";

    return {
      id: [
        row.device_id?.toString() || "device",
        row.port_name || "port",
        row.mac_address || row.ip_address || row.dns_name || "na",
      ].join(":"),
      deviceId: row.device_id?.toString() || "",
      deviceName: row.device_name || "Unknown",
      deviceIp: row.device_ip || "",
      port: row.port_name || "-",
      vlan: 1,
      status,
      speed: formatSpeed(row.speed_syntax),
      duplex: "auto",
      portLabel: row.port_description || undefined,
      cdpLldp: undefined,
      macAddress: row.mac_address || undefined,
      nicManufacturer: undefined,
      ipAddress: row.ip_address || undefined,
      dnsName: row.dns_name || undefined,
    };
  });

  return NextResponse.json(results);
}
