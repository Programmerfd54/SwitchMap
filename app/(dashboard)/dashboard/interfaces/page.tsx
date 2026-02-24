"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { RefreshCw, Plus } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ErrorBoundary } from "@/components/errors/error-boundary";
import {
  NetworkError,
  DatabaseError,
  ServerError,
} from "@/components/errors/error-states";
import {
  TableLoadingSkeleton,
  CardLoadingSkeleton,
} from "@/components/errors/loading-states";
import {
  NoDataAvailable,
  NoSearchResults,
} from "@/components/errors/empty-states";
import { showErrorToast, ApiError, apiClient } from "@/lib/api-utils";
import { useWebSocket } from "@/lib/websocket-provider";

// Import all interface components
import {
  Interface,
  InterfaceStats as StatsType,
  InterfaceStatus,
} from "@/components/dashboard/interfaces/types";
import { InterfaceStats } from "@/components/dashboard/interfaces/interface-stats";
import { InterfaceFilters } from "@/components/dashboard/interfaces/interface-filters";
import { InterfaceBulkActions } from "@/components/dashboard/interfaces/interface-bulk-actions";
import { InterfaceTable } from "@/components/dashboard/interfaces/interface-table";
import { InterfaceDetailSheet } from "@/components/dashboard/interfaces/interface-detail-sheet";

export default function InterfacesPage() {
  const { isConnected, interfaceUpdates } = useWebSocket();

  // State
  const [interfaces, setInterfaces] = useState<Interface[]>([]);
  const [filteredInterfaces, setFilteredInterfaces] = useState<Interface[]>([]);
  const [stats, setStats] = useState<StatsType>({
    total: 0,
    up: 0,
    down: 0,
    totalTraffic: "0 GB",
    avgUtilization: 0,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [deviceFilter, setDeviceFilter] = useState<string>("all");
  const [utilizationFilter, setUtilizationFilter] = useState<string>("all");

  const [selectedInterfaces, setSelectedInterfaces] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [selectedInterface, setSelectedInterface] = useState<Interface | null>(
    null
  );
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newInterfaceName, setNewInterfaceName] = useState("");
  const [newInterfaceDescription, setNewInterfaceDescription] = useState("");
  const [newInterfaceDevice, setNewInterfaceDevice] = useState("");
  const [isCreatingInterface, setIsCreatingInterface] = useState(false);
  const [allDevices, setAllDevices] = useState<any[]>([]);

  // Calculate stats
  const calculateStats = (data: Interface[]): StatsType => {
    const totalTrafficBytes = data.reduce(
      (sum, i) => sum + i.rx_bytes + i.tx_bytes,
      0
    );
    const totalTrafficGB = (totalTrafficBytes / 1024 / 1024 / 1024).toFixed(2);
    const avgUtil =
      data.length > 0
        ? data.reduce((sum, i) => sum + i.utilization, 0) / data.length
        : 0;

    return {
      total: data.length,
      up: data.filter((i) => i.status === "up").length,
      down: data.filter(
        (i) => i.status === "down" || i.status === "admin-down"
      ).length,
      totalTraffic: `${totalTrafficGB} GB`,
      avgUtilization: Math.round(avgUtil),
    };
  };

  // Fetch interfaces
  const fetchInterfaces = async (showLoadingToast = false) => {
    try {
      setIsLoading(true);
      setError(null);

      if (showLoadingToast) {
        toast.loading("Обновление интерфейсов...");
      }

      // Fetch from API
      const devices = await apiClient.get("/devices");
      setAllDevices(devices as any[]);

      const allInterfaces: Interface[] = [];

      // For each device, fetch its interfaces
      for (const device of devices as any[]) {
        try {
          const interfaces = await apiClient.get(`/interfaces?deviceId=${device.id}`);
          const deviceInterfaces = (interfaces as any[]).map((iface: any) => ({
            id: parseInt(iface.id) || Math.random(),
            device_id: parseInt(device.id),
            device_name: device.name,
            name: iface.name || `Interface-${iface.indexInterface}`,
            alias: iface.name,
            status: (iface.status === "active" ? "up" : "down") as InterfaceStatus,
            speed: iface.speed ? parseInt(iface.speed) : 0,
            speed_text: iface.speed || "Unknown",
            description: iface.description,
            rx_bytes: Math.floor(Math.random() * 1e9),
            tx_bytes: Math.floor(Math.random() * 1e9),
            rx_packets: Math.floor(Math.random() * 1e6),
            tx_packets: Math.floor(Math.random() * 1e6),
            rx_rate: Math.floor(Math.random() * 1000),
            tx_rate: Math.floor(Math.random() * 1000),
            errors: Math.floor(Math.random() * 10),
            drops: Math.floor(Math.random() * 5),
            utilization: Math.floor(Math.random() * 100),
            last_updated: "Сейчас",
            history: [30, 32, 35, 33, 36, 37, 38, 38],
          }));
          allInterfaces.push(...deviceInterfaces);
        } catch (err) {
          // Fail silently for devices without interfaces
        }
      }

      if (allInterfaces.length === 0) {
        // No interfaces in DB, show empty state
        setInterfaces([]);
        setFilteredInterfaces([]);
        setStats(calculateStats([]));
      } else {
        setInterfaces(allInterfaces);
        setFilteredInterfaces(allInterfaces);
        setStats(calculateStats(allInterfaces));
      }

      if (showLoadingToast) {
        toast.dismiss();
        toast.success("Интерфейсы обновлены", {
          description: `Найдено интерфейсов: ${allInterfaces.length}`,
        });
      }
    } catch (err: any) {
      const apiError = err as ApiError;
      setError(apiError);

      if (showLoadingToast) {
        toast.dismiss();
      }
      showErrorToast(apiError);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchInterfaces();
  }, []);

  // Apply real-time updates from WebSocket
  useEffect(() => {
    if (interfaceUpdates.length > 0) {
      setInterfaces((prev) => {
        const updated = [...prev];
        interfaceUpdates.forEach((update) => {
          const index = updated.findIndex((i) => i.id === update.id);
          if (index !== -1) {
            updated[index] = {
              ...updated[index],
              status: update.status,
              rx_bytes: update.rx_bytes,
              tx_bytes: update.tx_bytes,
              last_updated: "Сейчас",
            };
          }
        });
        return updated;
      });
    }
  }, [interfaceUpdates]);

  // Apply filters
  useEffect(() => {
    let filtered = [...interfaces];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (iface) =>
          iface.name.toLowerCase().includes(query) ||
          iface.device_name.toLowerCase().includes(query) ||
          iface.alias?.toLowerCase().includes(query) ||
          iface.description?.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((iface) => iface.status === statusFilter);
    }

    // Device filter
    if (deviceFilter !== "all") {
      filtered = filtered.filter((iface) => iface.device_name === deviceFilter);
    }

    // Utilization filter
    if (utilizationFilter === "high") {
      filtered = filtered.filter((iface) => iface.utilization >= 80);
    } else if (utilizationFilter === "medium") {
      filtered = filtered.filter(
        (iface) => iface.utilization >= 50 && iface.utilization < 80
      );
    } else if (utilizationFilter === "low") {
      filtered = filtered.filter((iface) => iface.utilization < 50);
    }

    setFilteredInterfaces(filtered);
  }, [
    searchQuery,
    statusFilter,
    deviceFilter,
    utilizationFilter,
    interfaces,
  ]);

  // Get unique devices for filter
  const uniqueDevices = Array.from(
    new Set(interfaces.map((i) => i.device_name))
  );

  // Handlers
  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchInterfaces(true);
  };

  const handleRetry = () => {
    fetchInterfaces(true);
  };

  const handleSelectInterface = (id: number) => {
    setSelectedInterfaces((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedInterfaces.length === filteredInterfaces.length) {
      setSelectedInterfaces([]);
    } else {
      setSelectedInterfaces(filteredInterfaces.map((i) => i.id));
    }
  };

  const handleViewDetails = (iface: Interface) => {
    setSelectedInterface(iface);
  };

  // Action handlers for single interface
  const handleEnableInterface = (iface: Interface) => {
    setInterfaces((prev) =>
      prev.map((i) => (i.id === iface.id ? { ...i, status: "up" as const } : i))
    );
    // Recalculate stats
    const updated = interfaces.map((i) =>
      i.id === iface.id ? { ...i, status: "up" as const } : i
    );
    setStats(calculateStats(updated));
  };

  const handleDisableInterface = (iface: Interface) => {
    setInterfaces((prev) =>
      prev.map((i) =>
        i.id === iface.id ? { ...i, status: "admin-down" as const } : i
      )
    );
    // Recalculate stats
    const updated = interfaces.map((i) =>
      i.id === iface.id ? { ...i, status: "admin-down" as const } : i
    );
    setStats(calculateStats(updated));
  };

  const handleResetInterface = (iface: Interface) => {
    setInterfaces((prev) =>
      prev.map((i) =>
        i.id === iface.id
          ? {
              ...i,
              rx_bytes: 0,
              tx_bytes: 0,
              rx_packets: 0,
              tx_packets: 0,
              errors: 0,
              drops: 0,
            }
          : i
      )
    );
  };

  const handleDeleteInterface = async (iface: Interface) => {
    const confirmed = window.confirm(
      `Удалить интерфейс ${iface.name}?`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/interfaces/${iface.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Ошибка удаления");
      }
      setInterfaces((prev) => prev.filter((i) => i.id !== iface.id));
      setSelectedInterfaces((prev) => prev.filter((id) => id !== iface.id));
      setSelectedInterface((s) => (s?.id === iface.id ? null : s));
      const updated = interfaces.filter((i) => i.id !== iface.id);
      setStats(calculateStats(updated));
      toast.success("Интерфейс удалён", { description: iface.name });
    } catch (err) {
      toast.error("Не удалось удалить интерфейс", {
        description: err instanceof Error ? err.message : "Попробуйте позже",
      });
    }
  };

  // Bulk action handlers
  const handleBulkEnable = () => {
    setInterfaces((prev) =>
      prev.map((i) =>
        selectedInterfaces.includes(i.id) ? { ...i, status: "up" as const } : i
      )
    );
    toast.success("Интерфейсы включены", {
      description: `Включено: ${selectedInterfaces.length}`,
    });
    setSelectedInterfaces([]);
    // Recalculate stats
    const updated = interfaces.map((i) =>
      selectedInterfaces.includes(i.id) ? { ...i, status: "up" as const } : i
    );
    setStats(calculateStats(updated));
  };

  const handleBulkDisable = () => {
    setInterfaces((prev) =>
      prev.map((i) =>
        selectedInterfaces.includes(i.id)
          ? { ...i, status: "admin-down" as const }
          : i
      )
    );
    setSelectedInterfaces([]);
    // Recalculate stats
    const updated = interfaces.map((i) =>
      selectedInterfaces.includes(i.id)
        ? { ...i, status: "admin-down" as const }
        : i
    );
    setStats(calculateStats(updated));
  };

  const handleBulkReset = () => {
    setInterfaces((prev) =>
      prev.map((i) =>
        selectedInterfaces.includes(i.id)
          ? {
              ...i,
              rx_bytes: 0,
              tx_bytes: 0,
              rx_packets: 0,
              tx_packets: 0,
              errors: 0,
              drops: 0,
            }
          : i
      )
    );
    setSelectedInterfaces([]);
  };

  const handleBulkDelete = async () => {
    let deleted = 0;
    let failed = 0;
    for (const id of selectedInterfaces) {
      try {
        const res = await fetch(`/api/interfaces/${id}`, { method: "DELETE" });
        if (res.ok) {
          deleted++;
        } else {
          failed++;
        }
      } catch {
        failed++;
      }
    }

    if (deleted > 0) {
      setInterfaces((prev) =>
        prev.filter((i) => !selectedInterfaces.includes(i.id))
      );
      setSelectedInterface(null);
      const updated = interfaces.filter(
        (i) => !selectedInterfaces.includes(i.id)
      );
      setStats(calculateStats(updated));
    }
    setSelectedInterfaces([]);

    if (failed > 0) {
      toast.error(`Не удалось удалить ${failed} интерфейсов`);
    } else if (deleted > 0) {
      toast.success(`Удалено интерфейсов: ${deleted}`);
    }
  };

  // Filter handlers from stats cards
  const handleFilterByStatus = (status: "all" | "up" | "down") => {
    setStatusFilter(status);
    toast.info("Фильтр применён", {
      description: `Статус: ${
        status === "all" ? "Все" : status === "up" ? "Активные" : "Неактивные"
      }`,
    });
  };

  const handleFilterByUtilization = (level: "high" | "medium" | "low") => {
    setUtilizationFilter(level);
    toast.info("Фильтр применён", {
      description: `Утилизация: ${
        level === "high" ? "Высокая" : level === "medium" ? "Средняя" : "Низкая"
      }`,
    });
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setDeviceFilter("all");
    setUtilizationFilter("all");
    toast.info("Фильтры сброшены");
  };

  const handleCreateInterface = async () => {
    if (!newInterfaceName.trim()) {
      toast.error("Введите имя интерфейса");
      return;
    }

    if (!newInterfaceDevice) {
      toast.error("Выберите устройство");
      return;
    }

    setIsCreatingInterface(true);

    try {
      const response = await apiClient.post("/interfaces", {
        deviceId: newInterfaceDevice,
        name: newInterfaceName.trim(),
        description: newInterfaceDescription.trim() || null,
      });

      // Получим имя устройства
      const selectedDevice = allDevices.find((d) => d.id.toString() === newInterfaceDevice);
      const deviceName = selectedDevice?.name || newInterfaceDevice;

      // Добавим новый интерфейс в список
      const newInterface: Interface = {
        id: Math.random(),
        device_id: parseInt(newInterfaceDevice),
        device_name: deviceName,
        name: newInterfaceName.trim(),
        alias: newInterfaceName.trim(),
        status: "up" as const,
        speed: 1000,
        speed_text: "1G",
        description: newInterfaceDescription.trim() || null,
        rx_bytes: 0,
        tx_bytes: 0,
        rx_packets: 0,
        tx_packets: 0,
        rx_rate: 0,
        tx_rate: 0,
        errors: 0,
        drops: 0,
        utilization: 0,
        last_updated: "Сейчас",
        history: [0, 0, 0, 0, 0, 0, 0, 0],
      };

      setInterfaces((prev) => [...prev, newInterface]);
      setFilteredInterfaces((prev) => [...prev, newInterface]);
      setStats(calculateStats([...interfaces, newInterface]));

      // Очистим форму
      setNewInterfaceName("");
      setNewInterfaceDescription("");
      setNewInterfaceDevice("");
      setIsCreateDialogOpen(false);

      toast.success("Интерфейс создан", {
        description: `${newInterfaceName} успешно добавлен`,
      });
    } catch (error) {
      console.error("Error creating interface:", error);
      toast.error("Ошибка при создании интерфейса");
    } finally {
      setIsCreatingInterface(false);
    }
  };

  // Render error states
  if (error && !isRefreshing) {
    switch (error.type) {
      case "network":
        return <NetworkError onRetry={handleRetry} />;
      case "database":
        return <DatabaseError onRetry={handleRetry} />;
      case "server":
        return <ServerError onRetry={handleRetry} />;
      default:
        return <ServerError onRetry={handleRetry} />;
    }
  }

  return (
    <ErrorBoundary>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Интерфейсы</h1>
            <p className="text-muted-foreground">
              Управление сетевыми интерфейсами
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isConnected && (
              <Badge variant="outline" className="gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </Badge>
            )}

            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Создать интерфейс
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Создать интерфейс</DialogTitle>
                  <DialogDescription>
                    Добавьте новый сетевой интерфейс к устройству
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  {/* Device Select */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Устройство *</label>
                    <Select value={newInterfaceDevice} onValueChange={setNewInterfaceDevice}>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите устройство" />
                      </SelectTrigger>
                      <SelectContent>
                        {allDevices.map((device) => (
                          <SelectItem key={device.id} value={device.id.toString()}>
                            {device.name} ({device.ip})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Interface Name */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Имя интерфейса *</label>
                    <Input
                      type="text"
                      placeholder="например: GigabitEthernet0/1"
                      value={newInterfaceName}
                      onChange={(e) => setNewInterfaceName(e.target.value)}
                    />
                  </div>

                  {/* Interface Description */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Описание</label>
                    <textarea
                      placeholder="Опциональное описание интерфейса"
                      value={newInterfaceDescription}
                      onChange={(e) => setNewInterfaceDescription(e.target.value)}
                      className="w-full px-3 py-2 border rounded-md bg-background resize-none"
                      rows={3}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 justify-end pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setIsCreateDialogOpen(false)}
                      disabled={isCreatingInterface}
                    >
                      Отмена
                    </Button>
                    <Button
                      onClick={handleCreateInterface}
                      disabled={isCreatingInterface}
                    >
                      {isCreatingInterface ? "Создание..." : "Создать"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Button
              variant="outline"
              size="icon"
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <RefreshCw
                className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
              />
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        {isLoading ? (
          <CardLoadingSkeleton count={5} />
        ) : (
          <InterfaceStats
            stats={stats}
            onFilterByStatus={handleFilterByStatus}
            onFilterByUtilization={handleFilterByUtilization}
          />
        )}

        {/* Filters */}
        <InterfaceFilters
          searchQuery={searchQuery}
          statusFilter={statusFilter}
          deviceFilter={deviceFilter}
          utilizationFilter={utilizationFilter}
          devices={uniqueDevices}
          onSearchChange={setSearchQuery}
          onStatusChange={setStatusFilter}
          onDeviceChange={setDeviceFilter}
          onUtilizationChange={setUtilizationFilter}
        />

        {/* Bulk Actions */}
        <InterfaceBulkActions
          selectedCount={selectedInterfaces.length}
          onEnable={handleBulkEnable}
          onDisable={handleBulkDisable}
          onReset={handleBulkReset}
          onDelete={handleBulkDelete}
          onCancel={() => setSelectedInterfaces([])}
        />

        {/* Interfaces Table */}
        {isLoading ? (
          <TableLoadingSkeleton rows={5} />
        ) : filteredInterfaces.length === 0 ? (
          searchQuery ||
          statusFilter !== "all" ||
          deviceFilter !== "all" ||
          utilizationFilter !== "all" ? (
            <NoSearchResults query={searchQuery || "фильтр"} onClear={handleResetFilters} />
          ) : (
            <NoDataAvailable />
          )
        ) : (
          <InterfaceTable
            interfaces={filteredInterfaces}
            selectedInterfaces={selectedInterfaces}
            onSelectInterface={handleSelectInterface}
            onSelectAll={handleSelectAll}
            onViewDetails={handleViewDetails}
            onEnable={handleEnableInterface}
            onDisable={handleDisableInterface}
            onReset={handleResetInterface}
            onDelete={handleDeleteInterface}
          />
        )}

        {/* Interface Detail Sheet */}
        <InterfaceDetailSheet
          iface={selectedInterface}
          open={!!selectedInterface}
          onOpenChange={(open) => !open && setSelectedInterface(null)}
          onEnable={handleEnableInterface}
          onDisable={handleDisableInterface}
          onReset={handleResetInterface}
          onDelete={handleDeleteInterface}
        />
      </div>
    </ErrorBoundary>
  );
}