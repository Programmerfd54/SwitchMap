"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  deviceSchema,
  DeviceFormData,
  deviceTypes,
  vendors,
  snmpVersions,
} from "@/lib/device-schema";
import { apiClient, showErrorToast, ApiError } from "@/lib/api-utils";

type Device = {
  id: string;
  name: string;
  ip: string;
  type: string;
  vendor: string | null;
  active: boolean;
  description?: string | null;
  location?: string | null;
};

interface DeviceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  device?: Device | null;
  onSuccess?: () => void;
}

export function DeviceDialog({
  open,
  onOpenChange,
  device,
  onSuccess,
}: DeviceDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEdit = !!device;

  const form = useForm<DeviceFormData>({
    resolver: zodResolver(deviceSchema),
    defaultValues: {
      name: "",
      ip: "",
      type: "",
      vendor: null,
      snmp_community: "public",
      snmp_version: "2c",
      port: 161,
      description: null,
      location: null,
      active: true,
    },
  });

  // Reset form when dialog opens/closes or device changes
  useEffect(() => {
    if (open) {
      if (device) {
        // Edit mode - fill form with device data
        form.reset({
          name: device.name,
          ip: device.ip,
          type: device.type,
          vendor: device.vendor,
          snmp_community: "public", // TODO: Get from device
          snmp_version: "2c",
          port: 161,
          description: device.description,
          location: device.location,
          active: device.active,
        });
      } else {
        // Add mode - reset to defaults
        form.reset({
          name: "",
          ip: "",
          type: "",
          vendor: null,
          snmp_community: "public",
          snmp_version: "2c",
          port: 161,
          description: null,
          location: null,
          active: true,
        });
      }
    }
  }, [open, device, form]);

  const onSubmit = async (data: DeviceFormData) => {
    setIsSubmitting(true);

    try {
      if (isEdit && device) {
        await apiClient.put(`/devices/${device.id}`, data);

        toast.success("Устройство обновлено", {
          description: `${data.name} успешно обновлено`,
        });
      } else {
        await apiClient.post("/devices", data);

        toast.success("Устройство добавлено", {
          description: `${data.name} успешно добавлено в сеть`,
        });
      }

      onOpenChange(false);
      onSuccess?.();
    } catch (error: any) {
      const apiError = error as ApiError;
      showErrorToast(apiError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Редактировать устройство" : "Добавить устройство"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Измените параметры устройства"
              : "Заполните форму для добавления нового сетевого устройства"}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Основная информация</h3>

              <div className="grid gap-4 md:grid-cols-2">
                {/* Device Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Название устройства *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Core-Switch-01"
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* IP Address */}
                <FormField
                  control={form.control}
                  name="ip"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>IP-адрес *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="192.168.1.1"
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Device Type */}
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Тип устройства *</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Выберите тип" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {deviceTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Vendor */}
                <FormField
                  control={form.control}
                  name="vendor"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Производитель</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value || undefined}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Выберите производителя" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {vendors.map((vendor) => (
                            <SelectItem key={vendor.value} value={vendor.value}>
                              {vendor.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* SNMP Settings */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Настройки SNMP</h3>

              <div className="grid gap-4 md:grid-cols-3">
                {/* SNMP Community */}
                <FormField
                  control={form.control}
                  name="snmp_community"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>SNMP Community</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="public"
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* SNMP Version */}
                <FormField
                  control={form.control}
                  name="snmp_version"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Версия SNMP</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {snmpVersions.map((version) => (
                            <SelectItem key={version.value} value={version.value}>
                              {version.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Port */}
                <FormField
                  control={form.control}
                  name="port"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Порт</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="161"
                          {...field}
                          onChange={(e) =>
                            field.onChange(parseInt(e.target.value) || 161)
                          }
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Additional Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Дополнительная информация</h3>

              {/* Location */}
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Расположение</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Серверная комната, стойка A1"
                        {...field}
                        value={field.value || ""}
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Описание</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Дополнительная информация об устройстве..."
                        {...field}
                        value={field.value || ""}
                        disabled={isSubmitting}
                        rows={3}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Active Status */}
              <FormField
                control={form.control}
                name="active"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">
                        Активное устройство
                      </FormLabel>
                      <FormDescription>
                        Включить мониторинг этого устройства
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        disabled={isSubmitting}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
              >
                Отмена
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isEdit ? "Сохранить" : "Добавить"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
