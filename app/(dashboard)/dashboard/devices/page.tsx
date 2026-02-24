"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Search,
  Plus,
  MoreVertical,
  RefreshCw,
  Network,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Eye,
  Edit,
  Trash2,
  Power,
  Activity,
  Server,
  Router,
  Shield,
  Wifi,
} from "lucide-react";
import { toast } from "sonner";
import { TopologyDevice } from "@/components/dashboard/topology/types";
import { DeviceDialog } from "@/components/dashboard/devices/device-dialog";
import { apiClient, ApiError, showErrorToast } from "@/lib/api-utils";
type DeviceRecord = TopologyDevice & {
  active: boolean;
  description?: string | null;
  location?: string | null;
  vendor?: string | null;
};

type DeviceDialogDevice = {
  id: string;
  name: string;
  ip: string;
  type: string;
  vendor: string | null;
  active: boolean;
  description?: string | null;
  location?: string | null;
};

const getDeviceIcon = (type: string) => {
  switch (type) {
    case "switch":
      return Network;
    case "router":
      return Router;
    case "firewall":
      return Shield;
    case "server":
      return Server;
    case "access-point":
      return Wifi;
    default:
      return Activity;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "online":
      return (
        <Badge variant="default" className="gap-1">
          <CheckCircle2 className="h-3 w-3" />
          Online
        </Badge>
      );
    case "warning":
      return (
        <Badge variant="secondary" className="gap-1">
          <AlertCircle className="h-3 w-3" />
          Warning
        </Badge>
      );
    case "offline":
      return (
        <Badge variant="destructive" className="gap-1">
          <XCircle className="h-3 w-3" />
          Offline
        </Badge>
      );
    default:
      return null;
  }
};

export default function DevicesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [devices, setDevices] = useState<DeviceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDevice, setEditingDevice] = useState<DeviceDialogDevice | null>(null);

  const loadDevices = async () => {
    setIsLoading(true);
    try {
      const data = await apiClient.get<DeviceRecord[]>("/devices");
      setDevices(data);
    } catch (error: any) {
      showErrorToast(error as ApiError);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDevices();
  }, []);

  // Calculate stats
  const stats = useMemo(() => {
    const total = devices.length;
    const online = devices.filter((d) => d.status === "online").length;
    const offline = devices.filter((d) => d.status === "offline").length;
    const warning = devices.filter((d) => d.status === "warning").length;

    return { total, online, offline, warning };
  }, [devices]);

  // Filter devices
  const filteredDevices = useMemo(() => {
    return devices.filter((device) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          device.name.toLowerCase().includes(query) ||
          device.ip_address.includes(query) ||
          device.vendor?.toLowerCase().includes(query) ||
          device.location?.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Type filter
      if (typeFilter !== "all" && device.type !== typeFilter) {
        return false;
      }

      // Status filter
      if (statusFilter !== "all" && device.status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [devices, searchQuery, typeFilter, statusFilter]);

  // Get unique types and vendors
  const deviceTypes = useMemo(
    () => Array.from(new Set(devices.map((d) => d.type))),
    [devices]
  );

  // Handlers
  const handleRefresh = async () => {
    toast.info("Обновление списка устройств...");
    await loadDevices();
    toast.success("Список обновлен");
  };

  const handleAddDevice = () => {
    setEditingDevice(null);
    setIsDialogOpen(true);
  };

  const handleViewDevice = (deviceId: string) => {
    router.push(`/dashboard/devices/${deviceId}`);
  };

  const handleEditDevice = (device: DeviceRecord) => {
    setEditingDevice({
      id: device.id,
      name: device.name,
      ip: device.ip_address,
      type: device.type,
      vendor: device.vendor ?? null,
      active: device.active,
      description: device.description ?? null,
      location: device.location ?? null,
    });
    setIsDialogOpen(true);
  };

  const handleDeleteDevice = async (device: DeviceRecord) => {
    const confirmed = window.confirm(
      `Удалить устройство ${device.name}?`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/devices/${device.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Ошибка удаления");
      }
      setDevices((prev) => prev.filter((d) => String(d.id) !== String(device.id)));
      toast.success("Устройство удалено", { description: device.name });
    } catch (err) {
      toast.error("Не удалось удалить устройство", {
        description: err instanceof Error ? err.message : "Попробуйте позже",
      });
    }
  };

  const handlePingDevice = (device: DeviceRecord) => {
    toast.loading("Ping...", { description: device.ip_address });
    setTimeout(() => {
      toast.success("Ping успешен", {
        description: `${device.ip_address} - 10ms`,
      });
    }, 1000);
  };

  const handleDialogChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setEditingDevice(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Устройства</h1>
          <p className="text-muted-foreground">
            Управление сетевыми устройствами
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button onClick={handleAddDevice}>
            <Plus className="h-4 w-4 mr-2" />
            Добавить устройство
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Всего устройств
            </CardTitle>
            <Network className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              В сети
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {stats.online}
            </div>
            <p className="text-xs text-muted-foreground">
              Активных устройств
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Offline</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {stats.offline}
            </div>
            <p className="text-xs text-muted-foreground">
              Недоступных
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Warning</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {stats.warning}
            </div>
            <p className="text-xs text-muted-foreground">
              Требуют внимания
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Поиск устройств..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Тип устройства" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все типы</SelectItem>
            {deviceTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Статус" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все статусы</SelectItem>
            <SelectItem value="online">Online</SelectItem>
            <SelectItem value="offline">Offline</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
          </SelectContent>
        </Select>

        {(searchQuery || typeFilter !== "all" || statusFilter !== "all") && (
          <Button
            variant="ghost"
            onClick={() => {
              setSearchQuery("");
              setTypeFilter("all");
              setStatusFilter("all");
            }}
          >
            Сбросить
          </Button>
        )}
      </div>

      {/* Devices Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Устройство</TableHead>
              <TableHead>IP адрес</TableHead>
              <TableHead>Тип</TableHead>
              <TableHead>Vendor</TableHead>
              <TableHead>Расположение</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Uptime</TableHead>
              <TableHead>Порты</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8">
                  <div className="text-muted-foreground">Загрузка данных...</div>
                </TableCell>
              </TableRow>
            ) : filteredDevices.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8">
                  <div className="text-muted-foreground">
                    {searchQuery || typeFilter !== "all" || statusFilter !== "all"
                      ? "Устройства не найдены"
                      : "Нет устройств"}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredDevices.map((device) => {
                const Icon = getDeviceIcon(device.type);
                return (
                  <TableRow
                    key={device.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => handleViewDevice(device.id)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Icon className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{device.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {device.model}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-1 rounded">
                        {device.ip_address}
                      </code>
                    </TableCell>
                    <TableCell className="capitalize">{device.type}</TableCell>
                    <TableCell>{device.vendor || "-"}</TableCell>
                    <TableCell className="text-sm">
                      {device.location || "-"}
                    </TableCell>
                    <TableCell>{getStatusBadge(device.status)}</TableCell>
                    <TableCell className="text-sm font-mono">
                      {device.uptime}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <span className="font-medium">{device.active_ports}</span>
                        <span className="text-muted-foreground">
                          /{device.total_ports}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Действия</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewDevice(device.id);
                            }}
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            Просмотр
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditDevice(device);
                            }}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Редактировать
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePingDevice(device);
                            }}
                          >
                            <Activity className="mr-2 h-4 w-4" />
                            Ping
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteDevice(device);
                            }}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Удалить
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Results info */}
      {filteredDevices.length > 0 && (
        <div className="text-sm text-muted-foreground">
          Показано {filteredDevices.length} из {devices.length} устройств
        </div>
      )}

      <DeviceDialog
        open={isDialogOpen}
        onOpenChange={handleDialogChange}
        device={editingDevice}
        onSuccess={loadDevices}
      />
    </div>
  );
}
