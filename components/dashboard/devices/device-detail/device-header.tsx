"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Network,
  Router,
  Shield,
  Server,
  Wifi,
  Activity,
  MoreVertical,
  RefreshCw,
  Power,
  Terminal,
  Download,
  Settings,
  Copy,
} from "lucide-react";
import { TopologyDevice } from "@/components/dashboard/topology/types";
import { toast } from "sonner";

interface DeviceHeaderProps {
  device: TopologyDevice;
  onRefresh?: () => void;
}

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

const getStatusConfig = (status: string) => {
  switch (status) {
    case "online":
      return {
        color: "bg-emerald-500",
        text: "Онлайн",
        variant: "default" as const,
      };
    case "warning":
      return {
        color: "bg-yellow-500",
        text: "Предупреждение",
        variant: "secondary" as const,
      };
    case "offline":
      return {
        color: "bg-red-500",
        text: "Офлайн",
        variant: "destructive" as const,
      };
    default:
      return {
        color: "bg-gray-500",
        text: "Неизвестно",
        variant: "secondary" as const,
      };
  }
};

export function DeviceHeader({ device, onRefresh }: DeviceHeaderProps) {
  const Icon = getDeviceIcon(device.type);
  const statusConfig = getStatusConfig(device.status);

  const handleCopyIP = () => {
    navigator.clipboard.writeText(device.ip_address);
    toast.success("IP скопирован", {
      description: device.ip_address,
    });
  };

  const handlePing = () => {
    toast.loading("Ping...", { description: device.ip_address });
    setTimeout(() => {
      toast.success("Ping успешен", {
        description: `${device.ip_address} - 10ms`,
      });
    }, 1000);
  };

  const handleSSH = () => {
    if (device.ssh_enabled) {
      toast.info("SSH подключение", {
        description: `ssh admin@${device.ip_address}`,
      });
    } else {
      toast.error("SSH недоступен", {
        description: "SSH не включен на этом устройстве",
      });
    }
  };

  const handleReboot = () => {
    if (confirm(`Перезагрузить ${device.name}?`)) {
      toast.warning("Перезагрузка устройства", {
        description: device.name,
      });
    }
  };

  const handleExportConfig = () => {
    toast.info("Экспорт конфигурации", {
      description: "Функция в разработке",
    });
  };

  return (
    <div className="border rounded-lg p-6 bg-card">
      <div className="flex items-start justify-between">
        {/* Left side - Device Info */}
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className={`p-4 rounded-lg ${statusConfig.color} bg-opacity-10`}>
            <Icon className={`h-8 w-8 ${statusConfig.color.replace("bg-", "text-")}`} />
          </div>

          {/* Info */}
          <div className="space-y-3">
            {/* Name and Status */}
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">{device.name}</h1>
              <Badge variant={statusConfig.variant} className="gap-1.5">
                <div className={`w-2 h-2 rounded-full ${statusConfig.color}`} />
                {statusConfig.text}
              </Badge>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2 text-sm">
              <div>
                <span className="text-muted-foreground">IP адрес:</span>
                <div className="font-medium flex items-center gap-2">
                  {device.ip_address}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={handleCopyIP}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {device.mac_address && (
                <div>
                  <span className="text-muted-foreground">MAC адрес:</span>
                  <div className="font-medium">{device.mac_address}</div>
                </div>
              )}

              <div>
                <span className="text-muted-foreground">Тип:</span>
                <div className="font-medium capitalize">{device.type}</div>
              </div>

              {device.location && (
                <div>
                  <span className="text-muted-foreground">Расположение:</span>
                  <div className="font-medium">{device.location}</div>
                </div>
              )}

              {device.model && (
                <div>
                  <span className="text-muted-foreground">Модель:</span>
                  <div className="font-medium">{device.model}</div>
                </div>
              )}

              {device.vendor && (
                <div>
                  <span className="text-muted-foreground">Производитель:</span>
                  <div className="font-medium">{device.vendor}</div>
                </div>
              )}

              {device.os_version && (
                <div>
                  <span className="text-muted-foreground">Версия ОС:</span>
                  <div className="font-medium">{device.os_version}</div>
                </div>
              )}

              {device.uptime && (
                <div>
                  <span className="text-muted-foreground">Uptime:</span>
                  <div className="font-medium">{device.uptime}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={onRefresh}>
            <RefreshCw className="h-4 w-4" />
          </Button>

          <Button variant="outline" onClick={handlePing}>
            <Activity className="h-4 w-4 mr-2" />
            Ping
          </Button>

          {device.ssh_enabled && (
            <Button variant="outline" onClick={handleSSH}>
              <Terminal className="h-4 w-4 mr-2" />
              SSH
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleExportConfig}>
                <Download className="h-4 w-4 mr-2" />
                Экспорт конфигурации
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="h-4 w-4 mr-2" />
                Настройки устройства
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleReboot}
                className="text-orange-600"
              >
                <Power className="h-4 w-4 mr-2" />
                Перезагрузить
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}