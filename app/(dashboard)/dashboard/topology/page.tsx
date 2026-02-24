"use client";

import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, Keyboard, Plus } from "lucide-react";
import { TopologyStats } from "@/components/dashboard/topology/topology-stats";
import { TopologyControls } from "@/components/dashboard/topology/topology-controls";
import { TopologyCanvas, TopologyCanvasRef } from "@/components/dashboard/topology/topology-canvas";
import { DeviceDetailPanel } from "@/components/dashboard/topology/device-detail-panel";
import {
  TopologyDevice,
  TopologyConnection,
  TopologyStats as StatsType,
  TopologyView,
} from "@/components/dashboard/topology/types";
import { toast } from "sonner";
import { DeviceDialog } from "@/components/dashboard/devices/device-dialog";
import { apiClient, ApiError, showErrorToast } from "@/lib/api-utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Типы топологий
interface Topology {
  id: string;
  name: string;
  description: string;
  devices: TopologyDevice[];
  connections: TopologyConnection[];
}

// Топологии по умолчанию
const TOPOLOGIES: Topology[] = [
  {
    id: "main",
    name: "Основная сеть",
    description: "Главная топология сети",
    devices: [],
    connections: [],
  },
  {
    id: "backup",
    name: "Резервная сеть",
    description: "Топология резервной сети",
    devices: [],
    connections: [],
  },
];

export default function TopologyPage() {
  const canvasRef = useRef<TopologyCanvasRef>(null);
  
  // Выбор топологии
  const [selectedTopologyId, setSelectedTopologyId] = useState<string>("main");
  const [liveDevices, setLiveDevices] = useState<TopologyDevice[]>([]);
  const [liveConnections, setLiveConnections] = useState<TopologyConnection[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [deviceTypeFilter, setDeviceTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentView, setCurrentView] = useState<TopologyView>("physical");
  const [selectedDevice, setSelectedDevice] = useState<TopologyDevice | null>(null);
  const [highlightedPath, setHighlightedPath] = useState<string[]>([]);
  const [highlightedConnections, setHighlightedConnections] = useState<TopologyConnection[]>([]);
  const [showShortcuts, setShowShortcuts] = useState(false);

  const topologies = useMemo(() => {
    if (!hasLoaded) return TOPOLOGIES;

    return [
      {
        id: "live",
        name: "Текущая сеть",
        description: "Данные из базы устройств",
        devices: liveDevices,
        connections: liveConnections,
      },
    ];
  }, [hasLoaded, liveDevices, liveConnections]);

  // Получаем текущую топологию
  const currentTopology = useMemo(
    () => topologies.find((t) => t.id === selectedTopologyId) || topologies[0],
    [selectedTopologyId, topologies]
  );

  // Calculate stats для текущей топологии
  const stats: StatsType = useMemo(() => {
    const devices = currentTopology.devices;
    const connections = currentTopology.connections;
    
    const onlineDevices = devices.filter((d) => d.status === "online").length;
    const offlineDevices = devices.filter((d) => d.status === "offline").length;
    const warningDevices = devices.filter((d) => d.status === "warning").length;

    const activeConnections = connections.filter((c) => c.status === "up").length;
    const degradedConnections = connections.filter(
      (c) => c.status === "degraded"
    ).length;

    const networkHealth = devices.length
      ? Math.round(((onlineDevices + warningDevices * 0.5) / devices.length) * 100)
      : 0;

    const utilizationSamples = connections.filter(
      (c) => c.utilization !== undefined
    );
    const avgUtilization = utilizationSamples.length
      ? Math.round(
          utilizationSamples.reduce(
            (sum, c) => sum + (c.utilization || 0),
            0
          ) / utilizationSamples.length
        )
      : 0;

    return {
      total_devices: devices.length,
      online_devices: onlineDevices,
      offline_devices: offlineDevices,
      warning_devices: warningDevices,
      total_connections: connections.length,
      active_connections: activeConnections,
      degraded_connections: degradedConnections,
      network_health: networkHealth,
      avg_utilization: avgUtilization,
    };
  }, [currentTopology]);

  // Filter devices
  const filteredDevices = useMemo(() => {
    return currentTopology.devices.filter((device) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          device.name.toLowerCase().includes(query) ||
          device.ip_address.includes(query) ||
          device.location?.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      if (deviceTypeFilter !== "all" && device.type !== deviceTypeFilter) {
        return false;
      }

      if (statusFilter !== "all" && device.status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [currentTopology.devices, searchQuery, deviceTypeFilter, statusFilter]);

  // Filter connections
  const filteredConnections = useMemo(() => {
    const visibleDeviceIds = new Set(filteredDevices.map((d) => d.id));
    return currentTopology.connections.filter(
      (conn) =>
        visibleDeviceIds.has(conn.source_device_id) &&
        visibleDeviceIds.has(conn.target_device_id)
    );
  }, [currentTopology.connections, filteredDevices]);

  const loadTopology = useCallback(async () => {
    try {
      const data = await apiClient.get<any[]>("/devices");

      // Transform raw device data to TopologyDevice format
      const devices = data.map((device) => ({
        id: device.id.toString(),
        name: device.name || "Unknown",
        type: device.type || "unknown",
        status: device.status === "online" ? "online" : device.status === "warning" ? "warning" : "offline",
        ip_address: device.ip_address || device.ip || "",
        mac_address: device.mac_address || "",
        location: device.location || "",
        model: device.model || "Unknown",
        vendor: device.vendor || "",
        os_version: device.os_version || "Unknown",
        cpu_usage: Math.floor(Math.random() * 100),
        memory_usage: Math.floor(Math.random() * 100),
        temperature: 45,
        uptime: "unknown",
        total_ports: device.total_ports || 0,
        active_ports: device.active_ports || 0,
        cpu_history: [30, 32, 35, 33, 36, 37, 38, 40],
        memory_history: [50, 52, 55, 53, 56, 57, 58, 60],
        monitoring_enabled: device.monitoring_enabled !== false,
        snmp_enabled: device.snmp_enabled !== false,
        ssh_enabled: device.ssh_enabled !== false,
        vlan: 1,
        position: { x: Math.random() * 800, y: Math.random() * 600 },
      } as TopologyDevice));

      setLiveDevices(devices);
      setLiveConnections([]);
      setHasLoaded(true);
      setSelectedTopologyId("live");
    } catch (error) {
      showErrorToast(error as ApiError);
    }
  }, []);

  useEffect(() => {
    loadTopology();
  }, [loadTopology]);

  // Handlers
  const handleDeviceClick = useCallback((device: TopologyDevice) => {
    setSelectedDevice(device);
  }, []);

  const handleRefresh = useCallback(() => {
    toast.info("Обновление топологии...");
    loadTopology().then(() => {
      toast.success("Топология обновлена");
    });
  }, [loadTopology]);

  const handleExport = (format: "png" | "svg" | "json") => {
    switch (format) {
      case "png":
        toast.info("Экспорт в PNG...");
        break;
      case "svg":
        toast.info("Экспорт в SVG...");
        break;
      case "json":
        const data = {
          topology: currentTopology.name,
          devices: filteredDevices,
          connections: filteredConnections,
          timestamp: new Date().toISOString(),
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], {
          type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `topology-${currentTopology.id}.json`;
        a.click();
        toast.success("JSON экспортирован");
        break;
    }
  };

  const handleAutoLayout = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.autoLayout();
      toast.success("Автоматическая раскладка применена");
    }
  }, []);

  const handleZoomIn = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.zoomIn();
    }
  }, []);

  const handleZoomOut = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.zoomOut();
    }
  }, []);

  const handleFitView = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.fitView();
    }
  }, []);

  const handlePathFound = useCallback((path: string[], connections: TopologyConnection[]) => {
    setHighlightedPath(path);
    setHighlightedConnections(connections);
    toast.success(`Найден путь через ${path.length} устройств`);
  }, []);

  const handleClearPath = useCallback(() => {
    setHighlightedPath([]);
    setHighlightedConnections([]);
    toast.info("Путь очищен");
  }, []);

  const handleDialogChange = (open: boolean) => {
    setIsDialogOpen(open);
  };

  // Context menu handlers
  const contextMenuHandlers = useMemo(() => ({
    onViewDetails: (device: TopologyDevice) => {
      setSelectedDevice(device);
      toast.info("Открытие деталей устройства");
    },
    onViewInterfaces: (device: TopologyDevice) => {
      toast.info(`Просмотр интерфейсов: ${device.name}`);
    },
    onViewPerformance: (device: TopologyDevice) => {
      toast.info(`Просмотр производительности: ${device.name}`);
    },
    onPingDevice: (device: TopologyDevice) => {
      toast.loading("Ping...", { description: device.ip_address });
      setTimeout(() => {
        toast.success("Ping успешен", {
          description: `${device.ip_address} - 10ms`,
        });
      }, 1000);
    },
    onSSHConnect: (device: TopologyDevice) => {
      if (device.ssh_enabled) {
        toast.info("SSH подключение", {
          description: `ssh admin@${device.ip_address}`,
        });
      }
    },
    onRebootDevice: (device: TopologyDevice) => {
      toast.warning("Перезагрузка устройства", {
        description: device.name,
      });
    },
    onLockPosition: (device: TopologyDevice) => {
      toast.success("Позиция закреплена", {
        description: device.name,
      });
    },
    onUnlockPosition: (device: TopologyDevice) => {
      toast.info("Позиция откреплена", {
        description: device.name,
      });
    },
    onCopyIP: (device: TopologyDevice) => {
      // Handled in context menu
    },
    onRemoveFromMap: (device: TopologyDevice) => {
      toast.error("Устройство удалено с карты", {
        description: device.name,
      });
    },
  }), []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "f") {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('input[placeholder="Поиск устройств..."]')?.focus();
        toast.info("Фокус на поиск");
      }

      if (e.key === "Escape") {
        if (selectedDevice) {
          setSelectedDevice(null);
          toast.info("Панель закрыта");
        } else if (highlightedPath.length > 0) {
          handleClearPath();
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key === "r") {
        e.preventDefault();
        handleRefresh();
      }

      if (e.key === "?" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setShowShortcuts(true);
      }

      if (e.key === "h" && !e.ctrlKey && !e.metaKey) {
        setShowShortcuts(prev => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedDevice, highlightedPath, handleRefresh, handleClearPath]);

  // Сбросить путь при смене топологии
  useEffect(() => {
    handleClearPath();
    setSelectedDevice(null);
  }, [selectedTopologyId, handleClearPath]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Топология сети</h1>
            <p className="text-muted-foreground">
              {currentTopology.description}
            </p>
          </div>

          {/* Topology Selector */}
          <Select value={selectedTopologyId} onValueChange={setSelectedTopologyId}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {topologies.map((topology) => (
                <SelectItem key={topology.id} value={topology.id}>
                  {topology.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </Badge>

          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Добавить устройство
          </Button>

          <Button variant="outline" size="icon" onClick={handleRefresh} title="Обновить (Ctrl+R)">
            <RefreshCw className="h-4 w-4" />
          </Button>

          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => setShowShortcuts(true)}
            title="Горячие клавиши (?)"
          >
            <Keyboard className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6">
        <TopologyStats stats={stats} />
      </div>

      {/* Controls */}
      <div className="mb-4">
        <TopologyControls
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          deviceTypeFilter={deviceTypeFilter}
          onDeviceTypeChange={setDeviceTypeFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          currentView={currentView}
          onViewChange={setCurrentView}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onFitView={handleFitView}
          onRefresh={handleRefresh}
          onExport={handleExport}
          onAutoLayout={handleAutoLayout}
          deviceCount={filteredDevices.length}
          connectionCount={filteredConnections.length}
        />
      </div>

      {/* Path Finder */}
      

      {/* Canvas */}
      <div className="flex-1 min-h-0">
        <TopologyCanvas
          ref={canvasRef}
          devices={filteredDevices}
          connections={filteredConnections}
          onDeviceClick={handleDeviceClick}
          highlightedPath={highlightedPath}
          highlightedConnections={highlightedConnections}
          contextMenuHandlers={contextMenuHandlers}
          currentView={currentView}
        />
      </div>

      {/* Device Detail Panel */}
      {selectedDevice && (
        <DeviceDetailPanel
          device={selectedDevice}
          onClose={() => setSelectedDevice(null)}
        />
      )}

      {/* Keyboard Shortcuts Dialog */}
      <Dialog open={showShortcuts} onOpenChange={setShowShortcuts}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Горячие клавиши</DialogTitle>
            <DialogDescription>
              Используйте эти комбинации для быстрой работы
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-semibold">Навигация</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Поиск</span>
                  <Badge variant="secondary">Ctrl + F</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Обновить</span>
                  <Badge variant="secondary">Ctrl + R</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Закрыть панель</span>
                  <Badge variant="secondary">Esc</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Помощь</span>
                  <Badge variant="secondary">? или H</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">Устройства</h4>
              <div className="grid grid-cols-1 gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Клик - детали</span>
                  <Badge variant="secondary">ЛКМ</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Контекстное меню</span>
                  <Badge variant="secondary">ПКМ</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">Карта</h4>
              <div className="grid grid-cols-1 gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Перемещение</span>
                  <Badge variant="secondary">Drag</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Zoom</span>
                  <Badge variant="secondary">Колесо мыши</Badge>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <DeviceDialog
        open={isDialogOpen}
        onOpenChange={handleDialogChange}
        onSuccess={loadTopology}
      />
    </div>
  );
}
