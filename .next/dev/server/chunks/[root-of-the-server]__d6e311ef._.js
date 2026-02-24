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
"[project]/lib/device-schema.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "deviceSchema",
    ()=>deviceSchema,
    "deviceTypes",
    ()=>deviceTypes,
    "snmpVersions",
    ()=>snmpVersions,
    "vendors",
    ()=>vendors
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z>");
;
// IP address validation regex
const ipv4Regex = /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)\.?\b){4}$/;
const deviceSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Название устройства обязательно").min(3, "Название должно содержать минимум 3 символа").max(100, "Название не может быть длиннее 100 символов").regex(/^[a-zA-Z0-9\-_]+$/, "Используйте только буквы, цифры, дефис и подчеркивание"),
    ip: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "IP-адрес обязателен").regex(ipv4Regex, "Некорректный IP-адрес (пример: 192.168.1.1)"),
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Выберите тип устройства"),
    vendor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(50, "Название производителя не может быть длиннее 50 символов").optional().nullable(),
    snmp_community: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "SNMP community обязателен").min(3, "SNMP community должен содержать минимум 3 символа").max(50, "SNMP community не может быть длиннее 50 символов").optional(),
    snmp_version: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "1",
        "2c",
        "3"
    ]).default("2c").optional(),
    port: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int("Порт должен быть целым числом").min(1, "Порт должен быть больше 0").max(65535, "Порт не может быть больше 65535").default(161).optional(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(500, "Описание не может быть длиннее 500 символов").optional().nullable(),
    location: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(200, "Расположение не может быть длиннее 200 символов").optional().nullable(),
    active: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().default(true)
});
const deviceTypes = [
    {
        value: "switch",
        label: "Коммутатор (Switch)"
    },
    {
        value: "router",
        label: "Маршрутизатор (Router)"
    },
    {
        value: "firewall",
        label: "Межсетевой экран (Firewall)"
    },
    {
        value: "access-point",
        label: "Точка доступа (Access Point)"
    },
    {
        value: "server",
        label: "Сервер (Server)"
    },
    {
        value: "other",
        label: "Другое"
    }
];
const vendors = [
    {
        value: "cisco",
        label: "Cisco"
    },
    {
        value: "mikrotik",
        label: "MikroTik"
    },
    {
        value: "juniper",
        label: "Juniper"
    },
    {
        value: "hp",
        label: "HP/Aruba"
    },
    {
        value: "huawei",
        label: "Huawei"
    },
    {
        value: "dell",
        label: "Dell"
    },
    {
        value: "ubiquiti",
        label: "Ubiquiti"
    },
    {
        value: "zyxel",
        label: "Zyxel"
    },
    {
        value: "dlink",
        label: "D-Link"
    },
    {
        value: "tplink",
        label: "TP-Link"
    },
    {
        value: "other",
        label: "Другой"
    }
];
const snmpVersions = [
    {
        value: "1",
        label: "SNMP v1"
    },
    {
        value: "2c",
        label: "SNMP v2c"
    },
    {
        value: "3",
        label: "SNMP v3"
    }
];
}),
"[project]/lib/device-data.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "fetchDeviceById",
    ()=>fetchDeviceById,
    "fetchDevices",
    ()=>fetchDevices,
    "prepareDeviceInput",
    ()=>prepareDeviceInput,
    "searchDevices",
    ()=>searchDevices
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const normalizeType = (rawType, name)=>{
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
const normalizeDbType = (rawType)=>{
    if (!rawType) return null;
    return rawType.replace(/_/g, "-");
};
const toBool = (value)=>{
    if (value === null || value === undefined) return false;
    if (typeof value === "bigint") return value > 0n;
    return value > 0;
};
const formatDevice = (device, counts)=>{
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
        ssh_enabled: isActive
    };
};
const getPortCounts = async ()=>{
    const totalRows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["Prisma"].sql`
    SELECT link_device_id, COUNT(*)::bigint AS total
    FROM switchmap.interface_list
    GROUP BY link_device_id
  `);
    const activeRows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["Prisma"].sql`
    SELECT link_device_id, COUNT(DISTINCT "interface-index")::bigint AS active
    FROM switchmap.link_mac_int
    GROUP BY link_device_id
  `);
    const totalMap = new Map();
    const activeMap = new Map();
    totalRows.forEach((row)=>{
        totalMap.set(row.link_device_id.toString(), Number(row.total));
    });
    activeRows.forEach((row)=>{
        activeMap.set(row.link_device_id.toString(), Number(row.active));
    });
    return {
        totalMap,
        activeMap
    };
};
const fetchDevices = async ()=>{
    const [devices, counts] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].device.findMany({
            include: {
                vendor: true
            },
            orderBy: {
                id: "asc"
            }
        }),
        getPortCounts()
    ]);
    return devices.map((device)=>{
        const id = device.id.toString();
        return formatDevice(device, {
            total: counts.totalMap.get(id) || 0,
            active: counts.activeMap.get(id) || 0
        });
    });
};
const searchDevices = async (search)=>{
    const [devices, counts] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].device.findMany({
            where: {
                OR: [
                    {
                        name: {
                            contains: search,
                            mode: "insensitive"
                        }
                    },
                    {
                        ip: {
                            contains: search,
                            mode: "insensitive"
                        }
                    },
                    {
                        description: {
                            contains: search,
                            mode: "insensitive"
                        }
                    },
                    {
                        type: {
                            contains: search,
                            mode: "insensitive"
                        }
                    },
                    {
                        vendor: {
                            name: {
                                contains: search,
                                mode: "insensitive"
                            }
                        }
                    }
                ]
            },
            include: {
                vendor: true
            },
            take: 50
        }),
        getPortCounts()
    ]);
    return devices.map((device)=>{
        const id = device.id.toString();
        return formatDevice(device, {
            total: counts.totalMap.get(id) || 0,
            active: counts.activeMap.get(id) || 0
        });
    });
};
const fetchDeviceById = async (id)=>{
    const [device, counts] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].device.findUnique({
            where: {
                id
            },
            include: {
                vendor: true
            }
        }),
        getPortCounts()
    ]);
    if (!device) return null;
    const deviceId = device.id.toString();
    return formatDevice(device, {
        total: counts.totalMap.get(deviceId) || 0,
        active: counts.activeMap.get(deviceId) || 0
    });
};
const prepareDeviceInput = async (data)=>{
    const vendorName = data.vendor?.trim().toLowerCase();
    let vendorId = null;
    if (vendorName) {
        const existingVendor = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vendor.findFirst({
            where: {
                name: vendorName
            }
        });
        if (existingVendor) {
            vendorId = existingVendor.id;
        } else {
            const createdVendor = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vendor.create({
                data: {
                    name: vendorName
                }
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
        active: data.active ? 1n : 0n
    };
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/api/devices/[id]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "PUT",
    ()=>PUT,
    "dynamic",
    ()=>dynamic,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$device$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/device-schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$device$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/device-data.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$device$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$device$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const runtime = "nodejs";
const dynamic = "force-dynamic";
const parseId = (idParam)=>{
    try {
        return BigInt(idParam);
    } catch  {
        return null;
    }
};
async function GET(_request, { params }) {
    const resolvedParams = await params;
    const id = parseId(resolvedParams.id);
    if (!id) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: "Некорректный ID"
        }, {
            status: 400
        });
    }
    const device = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$device$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchDeviceById"])(id);
    if (!device) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: "Устройство не найдено"
        }, {
            status: 404
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(device);
}
async function PUT(request, { params }) {
    const resolvedParams = await params;
    const id = parseId(resolvedParams.id);
    if (!id) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: "Некорректный ID"
        }, {
            status: 400
        });
    }
    const body = await request.json().catch(()=>null);
    if (!body) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: "Некорректные данные"
        }, {
            status: 400
        });
    }
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$device$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["deviceSchema"].safeParse(body);
    if (!parsed.success) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: parsed.error.issues[0]?.message || "Некорректные данные"
        }, {
            status: 400
        });
    }
    const data = parsed.data;
    const duplicate = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].device.findFirst({
        where: {
            id: {
                not: id
            },
            OR: [
                {
                    name: data.name
                },
                {
                    ip: data.ip
                }
            ]
        }
    });
    if (duplicate) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: "Устройство с таким именем или IP уже существует"
        }, {
            status: 409
        });
    }
    const deviceInput = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$device$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prepareDeviceInput"])({
        name: data.name,
        ip: data.ip,
        type: data.type,
        vendor: data.vendor || null,
        description: data.description || null,
        location: data.location || null,
        active: data.active
    });
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].device.update({
        where: {
            id
        },
        data: deviceInput
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        success: true
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__d6e311ef._.js.map