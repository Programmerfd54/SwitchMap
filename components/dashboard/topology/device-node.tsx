"use client";

import { memo } from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Server,
  Router,
  Shield,
  HardDrive,
  Wifi,
  Laptop,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Activity,
  Zap,
} from "lucide-react";
import { DeviceNodeData, DeviceType } from "./types";
import { DeviceContextMenu } from "./device-context-menu";

const getDeviceIcon = (type: DeviceType) => {
  const iconClass = "h-6 w-6";
  switch (type) {
    case "switch":
      return <Server className={iconClass} />;
    case "router":
      return <Router className={iconClass} />;
    case "firewall":
      return <Shield className={iconClass} />;
    case "server":
      return <HardDrive className={iconClass} />;
    case "access-point":
      return <Wifi className={iconClass} />;
    case "endpoint":
      return <Laptop className={iconClass} />;
  }
};

const getStatusIcon = (status: "online" | "offline" | "warning") => {
  const iconClass = "h-4 w-4";
  switch (status) {
    case "online":
      return <CheckCircle2 className={`${iconClass} text-emerald-600`} />;
    case "warning":
      return <AlertTriangle className={`${iconClass} text-yellow-600`} />;
    case "offline":
      return <XCircle className={`${iconClass} text-red-600`} />;
  }
};

const getStatusColor = (status: "online" | "offline" | "warning", isHighlighted: boolean) => {
  if (isHighlighted) {
    return "border-blue-500 bg-blue-50 dark:bg-blue-950 ring-2 ring-blue-500";
  }
  
  switch (status) {
    case "online":
      return "border-emerald-500 bg-emerald-50 dark:bg-emerald-950";
    case "warning":
      return "border-yellow-500 bg-yellow-50 dark:bg-yellow-950";
    case "offline":
      return "border-red-500 bg-red-50 dark:bg-red-950";
  }
};

const getDeviceTypeLabel = (type: DeviceType) => {
  switch (type) {
    case "switch":
      return "Коммутатор";
    case "router":
      return "Роутер";
    case "firewall":
      return "Файрволл";
    case "server":
      return "Сервер";
    case "access-point":
      return "Точка доступа";
    case "endpoint":
      return "Устройство";
  }
};

const getLoadingColor = (cpu: number | undefined, memory: number | undefined) => {
  if (!cpu && !memory) return "bg-gray-400";
  
  const avg = ((cpu || 0) + (memory || 0)) / 2;
  if (avg > 80) return "bg-red-500";
  if (avg > 60) return "bg-orange-500";
  if (avg > 40) return "bg-yellow-500";
  return "bg-emerald-500";
};

export const DeviceNode = memo(({ data }: NodeProps<DeviceNodeData>) => {
  const { device, onDeviceClick, isHighlighted, onContextMenu } = data;

  // Вычисляем среднюю загрузку для индикатора
  const avgLoad = device.cpu_usage && device.memory_usage 
    ? (device.cpu_usage + device.memory_usage) / 2 
    : undefined;

  const nodeContent = (
    <>
      {/* Connection Handles */}
      <Handle type="target" position={Position.Top} className="!bg-primary" />
      <Handle type="source" position={Position.Bottom} className="!bg-primary" />
      <Handle type="target" position={Position.Left} className="!bg-primary" />
      <Handle type="source" position={Position.Right} className="!bg-primary" />

      {/* Device Card */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className={`
                min-w-[180px] rounded-lg border-2 bg-background p-3 shadow-lg 
                transition-all cursor-pointer relative overflow-hidden
                hover:shadow-xl hover:scale-105
                ${getStatusColor(device.status, isHighlighted || false)}
              `}
              onClick={() => onDeviceClick(device)}
            >
              {/* Loading indicator bar */}
              {avgLoad !== undefined && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-800">
                  <div 
                    className={`h-full transition-all duration-300 ${getLoadingColor(device.cpu_usage, device.memory_usage)}`}
                    style={{ width: `${avgLoad}%` }}
                  />
                </div>
              )}

              {/* Header */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <div className="text-primary">
                    {getDeviceIcon(device.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">
                      {device.name}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {device.ip_address}
                    </p>
                  </div>
                </div>
                <div>{getStatusIcon(device.status)}</div>
              </div>

              {/* Details */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Порты:</span>
                  <span className="font-medium">
                    {device.active_ports}/{device.total_ports}
                  </span>
                </div>

                {device.cpu_usage !== undefined && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">CPU:</span>
                    <span className={`font-medium ${device.cpu_usage > 80 ? 'text-red-600' : ''}`}>
                      {device.cpu_usage}%
                    </span>
                  </div>
                )}

                {device.memory_usage !== undefined && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">RAM:</span>
                    <span className={`font-medium ${device.memory_usage > 80 ? 'text-red-600' : ''}`}>
                      {device.memory_usage}%
                    </span>
                  </div>
                )}
              </div>

              {/* Footer - Type Badge */}
              <div className="mt-2 pt-2 border-t flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  {getDeviceTypeLabel(device.type)}
                </Badge>
                
                {/* High load indicator */}
                {avgLoad !== undefined && avgLoad > 80 && (
                  <Zap className="h-3 w-3 text-red-600 animate-pulse" />
                )}
              </div>

              {/* Highlighted pulse animation */}
              {isHighlighted && (
                <div className="absolute inset-0 rounded-lg border-2 border-blue-500 animate-pulse pointer-events-none" />
              )}
            </div>
          </TooltipTrigger>

          <TooltipContent side="right" className="max-w-sm">
            <div className="space-y-2">
              <div>
                <p className="font-semibold">{device.name}</p>
                <p className="text-xs text-muted-foreground">
                  {device.ip_address}
                </p>
              </div>

              {device.model && (
                <div className="text-xs">
                  <span className="text-muted-foreground">Модель: </span>
                  <span>{device.model}</span>
                </div>
              )}

              {device.location && (
                <div className="text-xs">
                  <span className="text-muted-foreground">Расположение: </span>
                  <span>{device.location}</span>
                </div>
              )}

              {device.uptime && (
                <div className="text-xs">
                  <span className="text-muted-foreground">Uptime: </span>
                  <span>{device.uptime}</span>
                </div>
              )}

              {avgLoad !== undefined && (
                <div className="text-xs">
                  <span className="text-muted-foreground">Средняя загрузка: </span>
                  <span className={avgLoad > 80 ? 'text-red-600 font-semibold' : ''}>
                    {avgLoad.toFixed(0)}%
                  </span>
                </div>
              )}

              <div className="text-xs text-muted-foreground pt-1 border-t">
                ПКМ для контекстного меню
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </>
  );

  // Оборачиваем в контекстное меню если есть onContextMenu handlers
  if (onContextMenu) {
    return (
      <DeviceContextMenu
        device={device}
        onViewDetails={onContextMenu.onViewDetails}
        onViewInterfaces={onContextMenu.onViewInterfaces}
        onViewPerformance={onContextMenu.onViewPerformance}
        onPingDevice={onContextMenu.onPingDevice}
        onSSHConnect={onContextMenu.onSSHConnect}
        onRebootDevice={onContextMenu.onRebootDevice}
        onLockPosition={onContextMenu.onLockPosition}
        onUnlockPosition={onContextMenu.onUnlockPosition}
        onCopyIP={onContextMenu.onCopyIP}
        onRemoveFromMap={onContextMenu.onRemoveFromMap}
      >
        {nodeContent}
      </DeviceContextMenu>
    );
  }

  return nodeContent;
});

DeviceNode.displayName = "DeviceNode";