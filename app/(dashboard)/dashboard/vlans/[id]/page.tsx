"use client";

import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowLeft,
  Edit,
  Trash2,
  Network,
  Layers,
  Activity,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { VLAN, VLANDialog } from "@/components/dashboard/vlans/vlan-dialog";
import { TopologyDevice } from "@/components/dashboard/topology/types";

// Mock VLAN data
const MOCK_VLAN: VLAN = {
  id: "2",
  number: 10,
  name: "Management",
  description: "VLAN для управления сетевыми устройствами. Используется для административного доступа к оборудованию и мониторинга.",
  deviceCount: 9,
  portCount: 18,
};

// Mock devices in VLAN
const MOCK_DEVICES: TopologyDevice[] = [
  {
      id: "1",
      name: "Core-Switch-01",
      type: "switch",
      status: "online",
      ip_address: "192.168.1.1",
      location: "Server Room",
      model: "Cisco Catalyst 3850",
      vendor: "Cisco",
      total_ports: 48,
      active_ports: 32,
      vlan: 10,
      monitoring_enabled: false,
      snmp_enabled: false,
      ssh_enabled: false
  },
  {
    id: "2",
    name: "Core-Switch-02",
    type: "switch",
    status: "online",
    ip_address: "192.168.1.2",
    location: "Server Room",
    model: "Cisco Catalyst 3850",
    vendor: "Cisco",
    total_ports: 48,
    active_ports: 28,
    vlan: 10,
    monitoring_enabled: false,
    snmp_enabled: false,
    ssh_enabled: false
  },
  {
    id: "3",
    name: "Edge-Router-01",
    type: "router",
    status: "online",
    ip_address: "10.0.0.1",
    location: "MDF",
    model: "Cisco ISR 4451",
    vendor: "Cisco",
    total_ports: 8,
    active_ports: 6,
    vlan: 10,
    monitoring_enabled: false,
    snmp_enabled: false,
    ssh_enabled: false
  },
];

// Mock ports in VLAN
interface VLANPort {
  id: string;
  deviceId: string;
  deviceName: string;
  port: string;
  status: "Active" | "Inactive";
  mode: "Access" | "Trunk";
  nativeVLAN?: number;
  allowedVLANs?: string;
}

const MOCK_PORTS: VLANPort[] = [
  {
    id: "1",
    deviceId: "1",
    deviceName: "Core-Switch-01",
    port: "Fa1/0/1",
    status: "Active",
    mode: "Access",
  },
  {
    id: "2",
    deviceId: "1",
    deviceName: "Core-Switch-01",
    port: "Fa1/0/2",
    status: "Active",
    mode: "Access",
  },
  {
    id: "3",
    deviceId: "1",
    deviceName: "Core-Switch-01",
    port: "Fa1/0/48",
    status: "Active",
    mode: "Trunk",
    nativeVLAN: 1,
    allowedVLANs: "1,10,20,30",
  },
  {
    id: "4",
    deviceId: "2",
    deviceName: "Core-Switch-02",
    port: "Fa1/0/1",
    status: "Active",
    mode: "Access",
  },
  {
    id: "5",
    deviceId: "2",
    deviceName: "Core-Switch-02",
    port: "Fa1/0/2",
    status: "Active",
    mode: "Access",
  },
  {
    id: "6",
    deviceId: "2",
    deviceName: "Core-Switch-02",
    port: "Fa1/0/48",
    status: "Active",
    mode: "Trunk",
    nativeVLAN: 1,
    allowedVLANs: "1,10,20,30",
  },
  {
    id: "7",
    deviceId: "3",
    deviceName: "Edge-Router-01",
    port: "Gi0/0/0",
    status: "Active",
    mode: "Access",
  },
  {
    id: "8",
    deviceId: "3",
    deviceName: "Edge-Router-01",
    port: "Gi0/0/1",
    status: "Active",
    mode: "Access",
  },
];

export default function VLANDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [vlan] = useState<VLAN>(MOCK_VLAN);
  const [devices] = useState<TopologyDevice[]>(MOCK_DEVICES);
  const [ports] = useState<VLANPort[]>(MOCK_PORTS);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  // Calculate stats
  const stats = useMemo(() => {
    const activePorts = ports.filter((p) => p.status === "Active").length;
    const inactivePorts = ports.filter((p) => p.status === "Inactive").length;
    const accessPorts = ports.filter((p) => p.mode === "Access").length;
    const trunkPorts = ports.filter((p) => p.mode === "Trunk").length;

    return { activePorts, inactivePorts, accessPorts, trunkPorts };
  }, [ports]);

  // Handlers
  const handleBack = () => {
    router.push("/dashboard/vlans");
  };

  const handleEdit = () => {
    setIsEditDialogOpen(true);
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Удалить VLAN ${vlan.number} - ${vlan.name}?`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/vlans/${vlan.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Ошибка удаления");
      }
      toast.success("VLAN удалён", { description: vlan.name });
      router.push("/dashboard/vlans");
    } catch (err) {
      toast.error("Не удалось удалить VLAN", {
        description: err instanceof Error ? err.message : "Попробуйте позже",
      });
    }
  };

  const handleViewDevice = (deviceId: string) => {
    router.push(`/dashboard/devices/${deviceId}`);
  };

  const handleDialogSuccess = () => {
    toast.success("VLAN обновлен");
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <div>
        <Button variant="ghost" onClick={handleBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Назад к списку VLAN
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-mono text-base px-3 py-1">
              VLAN {vlan.number}
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{vlan.name}</h1>
          {vlan.description && (
            <p className="text-muted-foreground max-w-2xl">
              {vlan.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleEdit}>
            <Edit className="h-4 w-4 mr-2" />
            Редактировать
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-2" />
            Удалить
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Устройств</CardTitle>
            <Network className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{devices.length}</div>
            <p className="text-xs text-muted-foreground">В этом VLAN</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Портов</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{ports.length}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activePorts} активных
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Access Ports</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.accessPorts}</div>
            <p className="text-xs text-muted-foreground">Access mode</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trunk Ports</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.trunkPorts}</div>
            <p className="text-xs text-muted-foreground">Trunk mode</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="devices" className="space-y-4">
        <TabsList>
          <TabsTrigger value="devices">
            Устройства ({devices.length})
          </TabsTrigger>
          <TabsTrigger value="ports">Порты ({ports.length})</TabsTrigger>
          <TabsTrigger value="info">Информация</TabsTrigger>
        </TabsList>

        {/* Devices Tab */}
        <TabsContent value="devices" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Устройства в VLAN {vlan.number}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Устройство</TableHead>
                      <TableHead>IP адрес</TableHead>
                      <TableHead>Тип</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Расположение</TableHead>
                      <TableHead>Статус</TableHead>
                      <TableHead className="text-right">Действия</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {devices.map((device) => (
                      <TableRow
                        key={device.id}
                        className="cursor-pointer hover:bg-muted/50"
                        onClick={() => handleViewDevice(device.id)}
                      >
                        <TableCell className="font-medium">
                          {device.name}
                        </TableCell>
                        <TableCell>
                          <code className="text-xs bg-muted px-2 py-1 rounded">
                            {device.ip_address}
                          </code>
                        </TableCell>
                        <TableCell className="capitalize">
                          {device.type}
                        </TableCell>
                        <TableCell>{device.vendor}</TableCell>
                        <TableCell>{device.location || "-"}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              device.status === "online"
                                ? "default"
                                : "destructive"
                            }
                          >
                            {device.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewDevice(device.id);
                            }}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Ports Tab */}
        <TabsContent value="ports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Порты в VLAN {vlan.number}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Устройство</TableHead>
                      <TableHead>Порт</TableHead>
                      <TableHead>Статус</TableHead>
                      <TableHead>Режим</TableHead>
                      <TableHead>Native VLAN</TableHead>
                      <TableHead>Allowed VLANs</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ports.map((port) => (
                      <TableRow key={port.id}>
                        <TableCell className="font-medium">
                          {port.deviceName}
                        </TableCell>
                        <TableCell className="font-mono text-sm">
                          {port.port}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              port.status === "Active" ? "default" : "secondary"
                            }
                          >
                            {port.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{port.mode}</Badge>
                        </TableCell>
                        <TableCell>
                          {port.nativeVLAN ? (
                            <Badge variant="secondary">
                              {port.nativeVLAN}
                            </Badge>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {port.allowedVLANs || "-"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Info Tab */}
        <TabsContent value="info" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Информация о VLAN</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    VLAN ID
                  </p>
                  <p className="text-lg font-mono">{vlan.number}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Название
                  </p>
                  <p className="text-lg">{vlan.name}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Устройств
                  </p>
                  <p className="text-lg">{devices.length}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Портов
                  </p>
                  <p className="text-lg">{ports.length}</p>
                </div>
              </div>

              {vlan.description && (
                <>
                  <div className="border-t pt-4">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Описание
                    </p>
                    <p className="text-sm">{vlan.description}</p>
                  </div>
                </>
              )}

              <div className="border-t pt-4">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Статистика портов
                </p>
                <div className="grid gap-2 md:grid-cols-2">
                  <div className="flex justify-between p-2 rounded bg-muted/50">
                    <span className="text-sm">Access порты:</span>
                    <span className="text-sm font-medium">
                      {stats.accessPorts}
                    </span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-muted/50">
                    <span className="text-sm">Trunk порты:</span>
                    <span className="text-sm font-medium">
                      {stats.trunkPorts}
                    </span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-muted/50">
                    <span className="text-sm">Активные:</span>
                    <span className="text-sm font-medium text-emerald-600">
                      {stats.activePorts}
                    </span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-muted/50">
                    <span className="text-sm">Неактивные:</span>
                    <span className="text-sm font-medium text-muted-foreground">
                      {stats.inactivePorts}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Dialog */}
      <VLANDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        vlan={vlan}
        onSuccess={handleDialogSuccess}
      />
    </div>
  );
}