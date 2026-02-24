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
  Network,
  Server,
  Shield,
  Wifi,
  Router,
  Activity,
} from "lucide-react";
import { DeviceNodeData } from "./types";
import { DeviceContextMenu } from "./device-context-menu";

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

const getStatusColor = (status: string) => {
  switch (status) {
    case "online":
      return "bg-emerald-500";
    case "warning":
      return "bg-yellow-500";
    case "offline":
      return "bg-red-500";
    default:
      return "bg-gray-500";
  }
};

const getStatusBorderColor = (status: string) => {
  switch (status) {
    case "online":
      return "border-emerald-500";
    case "warning":
      return "border-yellow-500";
    case "offline":
      return "border-red-500";
    default:
      return "border-gray-500";
  }
};

export const DeviceNode = memo(({ data }: NodeProps<DeviceNodeData>) => {
  const { device, onDeviceClick, isHighlighted, onContextMenu } = data;
  const Icon = getDeviceIcon(device.type);
  const statusColor = getStatusColor(device.status);
  const borderColor = getStatusBorderColor(device.status);

  const handleClick = () => {
    onDeviceClick?.(device);
  };

  const nodeContent = (
    <div
      onClick={handleClick}
      className={`
        relative cursor-pointer transition-all
        ${isHighlighted ? "scale-110" : "hover:scale-105"}
      `}
    >
      {/* Connection Handles */}
      <Handle type="target" position={Position.Top} className="!bg-primary" />
      <Handle type="source" position={Position.Bottom} className="!bg-primary" />

      {/* Device Card */}
      <div
        className={`
          bg-background border-2 rounded-lg p-3 shadow-lg min-w-[160px]
          ${borderColor}
          ${isHighlighted ? "ring-4 ring-blue-500 ring-opacity-50" : ""}
        `}
      >
        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <div className={`p-2 rounded-md ${statusColor} bg-opacity-10`}>
            <Icon className={`h-5 w-5 ${statusColor.replace("bg-", "text-")}`} />
          </div>
          
          <div className="flex-1 min-w-0">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="font-semibold text-sm truncate">
                    {device.name}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{device.name}</p>
                  <p className="text-xs text-muted-foreground">{device.ip_address}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            <div className="text-xs text-muted-foreground truncate">
              {device.ip_address}
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <Badge
          variant={
            device.status === "online"
              ? "default"
              : device.status === "warning"
              ? "secondary"
              : "destructive"
          }
          className="text-xs"
        >
          <div className={`w-2 h-2 rounded-full ${statusColor} mr-1`} />
          {device.status === "online"
            ? "Онлайн"
            : device.status === "warning"
            ? "Предупреждение"
            : "Офлайн"}
        </Badge>

        {/* Metrics */}
        {device.cpu_usage !== undefined && device.status !== "offline" && (
          <div className="mt-2 space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">CPU:</span>
              <span className={device.cpu_usage > 80 ? "text-red-500 font-semibold" : ""}>
                {device.cpu_usage}%
              </span>
            </div>
            {device.memory_usage !== undefined && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">RAM:</span>
                <span className={device.memory_usage > 80 ? "text-red-500 font-semibold" : ""}>
                  {device.memory_usage}%
                </span>
              </div>
            )}
          </div>
        )}

        {/* Location */}
        {device.location && (
          <div className="mt-2 text-xs text-muted-foreground truncate">
            📍 {device.location}
          </div>
        )}
      </div>
    </div>
  );

  // Wrap with context menu if handlers provided
  if (onContextMenu) {
    return (
      <DeviceContextMenu device={device} {...onContextMenu}>
        {nodeContent}
      </DeviceContextMenu>
    );
  }

  return nodeContent;
});

DeviceNode.displayName = "DeviceNode";