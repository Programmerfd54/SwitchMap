import { z } from "zod";

// IP address validation regex
const ipv4Regex = /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)\.?\b){4}$/;

export const deviceSchema = z.object({
  name: z
    .string()
    .min(1, "Название устройства обязательно")
    .min(3, "Название должно содержать минимум 3 символа")
    .max(100, "Название не может быть длиннее 100 символов")
    .regex(/^[a-zA-Z0-9\-_]+$/, "Используйте только буквы, цифры, дефис и подчеркивание"),

  ip: z
    .string()
    .min(1, "IP-адрес обязателен")
    .regex(ipv4Regex, "Некорректный IP-адрес (пример: 192.168.1.1)"),

  type: z
    .string()
    .min(1, "Выберите тип устройства"),

  vendor: z
    .string()
    .max(50, "Название производителя не может быть длиннее 50 символов")
    .optional()
    .nullable(),

  snmp_community: z
    .string()
    .min(1, "SNMP community обязателен")
    .min(3, "SNMP community должен содержать минимум 3 символа")
    .max(50, "SNMP community не может быть длиннее 50 символов")
    .optional(),

  snmp_version: z
    .enum(["1", "2c", "3"])
    .default("2c")
    .optional(),

  port: z
    .number()
    .int("Порт должен быть целым числом")
    .min(1, "Порт должен быть больше 0")
    .max(65535, "Порт не может быть больше 65535")
    .default(161)
    .optional(),

  description: z
    .string()
    .max(500, "Описание не может быть длиннее 500 символов")
    .optional()
    .nullable(),

  location: z
    .string()
    .max(200, "Расположение не может быть длиннее 200 символов")
    .optional()
    .nullable(),

  active: z.boolean(),
});

export type DeviceFormData = z.infer<typeof deviceSchema>;

// Типы устройств
export const deviceTypes = [
  { value: "switch", label: "Коммутатор (Switch)" },
  { value: "router", label: "Маршрутизатор (Router)" },
  { value: "firewall", label: "Межсетевой экран (Firewall)" },
  { value: "access-point", label: "Точка доступа (Access Point)" },
  { value: "server", label: "Сервер (Server)" },
  { value: "other", label: "Другое" },
];

// Производители
export const vendors = [
  { value: "cisco", label: "Cisco" },
  { value: "mikrotik", label: "MikroTik" },
  { value: "juniper", label: "Juniper" },
  { value: "hp", label: "HP/Aruba" },
  { value: "huawei", label: "Huawei" },
  { value: "dell", label: "Dell" },
  { value: "ubiquiti", label: "Ubiquiti" },
  { value: "zyxel", label: "Zyxel" },
  { value: "dlink", label: "D-Link" },
  { value: "tplink", label: "TP-Link" },
  { value: "other", label: "Другой" },
];

// SNMP версии
export const snmpVersions = [
  { value: "1", label: "SNMP v1" },
  { value: "2c", label: "SNMP v2c" },
  { value: "3", label: "SNMP v3" },
];
