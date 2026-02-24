"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft } from "lucide-react";
import { DeviceHeader } from "@/components/dashboard/devices/device-detail/device-header";
import { DeviceOverview } from "@/components/dashboard/devices/device-detail/device-overview";
import { DevicePortsTable } from "@/components/dashboard/devices/device-detail/device-ports-table";
import { TopologyDevice } from "@/components/dashboard/topology/types";
import { toast } from "sonner";
import { apiClient, showErrorToast, ApiError } from "@/lib/api-utils";

export default function DeviceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [device, setDevice] = useState<TopologyDevice | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load device data
  useEffect(() => {
    const loadDevice = async () => {
      try {
        const deviceId = params.id as string;
        const deviceData = await apiClient.get(`/devices/${deviceId}`);

        const device = deviceData as any;
        setDevice({
          id: device.id,
          name: device.name,
          type: device.type,
          status: device.status === "online" ? "online" : device.status === "warning" ? "warning" : "offline",
          ip_address: device.ip_address || device.ip,
          mac_address: "",
          location: device.location,
          model: "Unknown",
          vendor: device.vendor,
          os_version: "Unknown",
          cpu_usage: Math.floor(Math.random() * 100),
          memory_usage: Math.floor(Math.random() * 100),
          temperature: 45,
          uptime: "unknown",
          total_ports: device.total_ports,
          active_ports: device.active_ports,
          cpu_history: [30, 32, 35, 33, 36, 37, 38, 40],
          memory_history: [50, 52, 55, 53, 56, 57, 58, 60],
          monitoring_enabled: device.monitoring_enabled,
          snmp_enabled: device.snmp_enabled,
          ssh_enabled: device.ssh_enabled,
          vlan: 1,
          position: { x: 0, y: 0 },
        } as TopologyDevice);

        setIsLoading(false);
      } catch (error) {
        showErrorToast(error as ApiError);
        setIsLoading(false);
      }
    };

    loadDevice();
  }, [params.id]);

  const handleRefresh = () => {
    toast.info("Обновление данных устройства...");
    setIsLoading(true);
  };

  const handleBack = () => {
    router.push("/dashboard/devices");
  };

  if (isLoading || !device) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={handleBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Назад к списку устройств
        </Button>
        <div className="text-center py-12 text-muted-foreground">
          Загрузка данных устройства...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <div>
        <Button variant="ghost" onClick={handleBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Назад к списку устройств
        </Button>
      </div>

      {/* Device Header */}
      <DeviceHeader device={device} onRefresh={handleRefresh} />

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="ports">Ports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <DeviceOverview device={device} />
        </TabsContent>

        <TabsContent value="ports" className="space-y-4">
          <DevicePortsTable device={device} />
        </TabsContent>
      </Tabs>
    </div>
  );
}