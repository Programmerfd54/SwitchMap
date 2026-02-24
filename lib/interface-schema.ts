import { z } from "zod";

export const interfaceSchema = z.object({
  name: z
    .string()
    .min(1, "Название интерфейса обязательно")
    .min(2, "Название должно содержать минимум 2 символа")
    .max(50, "Название не может быть длиннее 50 символов"),

  description: z
    .string()
    .max(255, "Описание не может быть длиннее 255 символов")
    .optional()
    .nullable(),

  speed: z
    .string()
    .optional()
    .nullable(),
});

export type InterfaceFormData = z.infer<typeof interfaceSchema>;

export const interfaceSpeeds = [
  { value: "10M", label: "10 Mbps" },
  { value: "100M", label: "100 Mbps" },
  { value: "1G", label: "1 Gbps" },
  { value: "10G", label: "10 Gbps" },
  { value: "25G", label: "25 Gbps" },
  { value: "40G", label: "40 Gbps" },
  { value: "100G", label: "100 Gbps" },
];
