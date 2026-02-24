module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dotenv$2f$config$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dotenv/config.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$adapter$2d$pg__$5b$external$5d$__$2840$prisma$2f$adapter$2d$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$29$__ = __turbopack_context__.i("[externals]/@prisma/adapter-pg [external] (@prisma/adapter-pg, esm_import, [project]/node_modules/@prisma/adapter-pg)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$adapter$2d$pg__$5b$external$5d$__$2840$prisma$2f$adapter$2d$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$adapter$2d$pg__$5b$external$5d$__$2840$prisma$2f$adapter$2d$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const globalForPrisma = globalThis;
const connectionString = process.env.DATABASE_URL ?? "postgresql://postgres:password@localhost:5432/switchmap?schema=switchmap";
const adapter = new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$adapter$2d$pg__$5b$external$5d$__$2840$prisma$2f$adapter$2d$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$29$__["PrismaPg"]({
    connectionString
});
const prisma = globalForPrisma.prisma ?? new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]({
    adapter,
    log: ("TURBOPACK compile-time truthy", 1) ? [
        "error",
        "warn"
    ] : "TURBOPACK unreachable"
});
if ("TURBOPACK compile-time truthy", 1) {
    globalForPrisma.prisma = prisma;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/api/ports/search/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const runtime = "nodejs";
const dynamic = "force-dynamic";
const IP_LIKE_REGEX = /^[0-9.]+$/;
const MAC_LIKE_REGEX = /^[0-9a-fA-F:.-]+$/;
const SPEED_LABELS = {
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
    other: "auto"
};
const normalizeMacSearch = (input)=>input.toLowerCase().replace(/[^0-9a-f]/g, "");
const formatSpeed = (syntax)=>{
    if (!syntax) return "auto";
    return SPEED_LABELS[syntax] || syntax;
};
const uniqueByKey = (rows)=>{
    const seen = new Set();
    const output = [];
    rows.forEach((row)=>{
        const key = [
            row.device_id?.toString() || "device",
            row.port_name || "port",
            row.mac_address || row.ip_address || row.dns_name || "na"
        ].join(":");
        if (seen.has(key)) return;
        seen.add(key);
        output.push(row);
    });
    return output;
};
async function GET(request) {
    const q = request.nextUrl.searchParams.get("q")?.trim() || "";
    const limitParam = Number(request.nextUrl.searchParams.get("limit") || 50);
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 200) : 50;
    if (!q) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json([]);
    }
    const isIpLike = IP_LIKE_REGEX.test(q);
    const isMacLike = MAC_LIKE_REGEX.test(q) && /[a-fA-F0-9]{2}/.test(q);
    let rows = [];
    if (isIpLike) {
        const ipPattern = `${q}%`;
        rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["Prisma"].sql`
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
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json([]);
        }
        rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["Prisma"].sql`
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
        const dnsRows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["Prisma"].sql`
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
        const descRows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["Prisma"].sql`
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
        rows = uniqueByKey([
            ...dnsRows,
            ...descRows
        ]);
    }
    const results = rows.map((row)=>{
        const status = row.mac_address || row.ip_address ? "Active" : "Inactive";
        return {
            id: [
                row.device_id?.toString() || "device",
                row.port_name || "port",
                row.mac_address || row.ip_address || row.dns_name || "na"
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
            dnsName: row.dns_name || undefined
        };
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(results);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__56be3d95._.js.map