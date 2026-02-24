"use client";

import { useCallback } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Settings,
  Eye,
  Power,
  PowerOff,
  RefreshCw,
  Trash2,
  Copy,
  Pin,
  PinOff,
  Cable,
  Activity,
  BarChart3,
  Terminal,
  Shield,
  Zap,
} from "lucide-react";
import { TopologyDevice } from "./types";
import { toast } from "sonner";

interface DeviceContextMenuProps {
  device: TopologyDevice;
  children: React.ReactNode;
  onViewDetails: (device: TopologyDevice) => void;
  onViewInterfaces: (device: TopologyDevice) => void;
  onViewPerformance: (device: TopologyDevice) => void;
  onPingDevice: (device: TopologyDevice) => void;
  onSSHConnect: (device: TopologyDevice) => void;
  onRebootDevice: (device: TopologyDevice) => void;
  onLockPosition: (device: TopologyDevice) => void;
  onUnlockPosition: (device: TopologyDevice) => void;
  onCopyIP: (device: TopologyDevice) => void;
  onRemoveFromMap: (device: TopologyDevice) => void;
}

export function DeviceContextMenu({
  device,
  children,
  onViewDetails,
  onViewInterfaces,
  onViewPerformance,
  onPingDevice,
  onSSHConnect,
  onRebootDevice,
  onLockPosition,
  onUnlockPosition,
  onCopyIP,
  onRemoveFromMap,
}: DeviceContextMenuProps) {
  const handlePing = useCallback(() => {
    onPingDevice(device);
    toast.info("Ping...", {
      description: `Проверка доступности ${device.ip_address}`,
    });
  }, [device, onPingDevice]);

  const handleSSH = useCallback(() => {
    if (!device.ssh_enabled) {
      toast.error("SSH недоступен", {
        description: "SSH не включен на этом устройстве",
      });
      return;
    }
    onSSHConnect(device);
  }, [device, onSSHConnect]);

  const handleCopyIP = useCallback(() => {
    navigator.clipboard.writeText(device.ip_address);
    toast.success("IP скопирован", {
      description: device.ip_address,
    });
  }, [device]);

  const handleReboot = useCallback(() => {
    // Показываем подтверждение
    if (confirm(`Перезагрузить ${device.name}?`)) {
      onRebootDevice(device);
      toast.warning("Перезагрузка...", {
        description: `${device.name} будет перезагружен`,
      });
    }
  }, [device, onRebootDevice]);

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        {children}
      </ContextMenuTrigger>
      
      <ContextMenuContent className="w-56">
        {/* View submenu */}
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Eye className="mr-2 h-4 w-4" />
            Просмотр
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem onClick={() => onViewDetails(device)}>
              <Settings className="mr-2 h-4 w-4" />
              Детали устройства
            </ContextMenuItem>
            <ContextMenuItem onClick={() => onViewInterfaces(device)}>
              <Cable className="mr-2 h-4 w-4" />
              Интерфейсы
            </ContextMenuItem>
            <ContextMenuItem onClick={() => onViewPerformance(device)}>
              <Activity className="mr-2 h-4 w-4" />
              Производительность
            </ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>

        <ContextMenuSeparator />

        {/* Network tools */}
        <ContextMenuItem onClick={handlePing}>
          <Zap className="mr-2 h-4 w-4" />
          Ping устройство
        </ContextMenuItem>

        {device.ssh_enabled && (
          <ContextMenuItem onClick={handleSSH}>
            <Terminal className="mr-2 h-4 w-4" />
            SSH подключение
          </ContextMenuItem>
        )}

        <ContextMenuItem onClick={handleCopyIP}>
          <Copy className="mr-2 h-4 w-4" />
          Копировать IP
        </ContextMenuItem>

        <ContextMenuSeparator />

        {/* Position lock */}
        <ContextMenuItem onClick={() => onLockPosition(device)}>
          <Pin className="mr-2 h-4 w-4" />
          Закрепить позицию
        </ContextMenuItem>

        <ContextMenuSeparator />

        {/* Management */}
        <ContextMenuSub>
          <ContextMenuSubTrigger className="text-orange-600">
            <Shield className="mr-2 h-4 w-4" />
            Управление
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem onClick={handleReboot}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Перезагрузить
            </ContextMenuItem>
            <ContextMenuItem onClick={() => onRemoveFromMap(device)}>
              <Trash2 className="mr-2 h-4 w-4" />
              Удалить с карты
            </ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  );
}