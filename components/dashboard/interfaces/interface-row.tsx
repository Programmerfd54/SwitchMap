"use client";

import { useState } from "react";
import { TableCell, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Signal,
  ChevronRight,
  MoreVertical,
  Power,
  PowerOff,
  Settings,
  Trash2,
  Eye,
  Copy,
  RefreshCw,
  Wifi,
  WifiOff,
} from "lucide-react";
import { toast } from "sonner";
import { Interface } from "./types";
import { InterfaceSparkline } from "./interface-sparkline";
import { InterfaceUtilization } from "./interface-utilization";
import { InterfaceTraffic } from "./interface-traffic";

interface InterfaceRowProps {
  iface: Interface;
  isSelected: boolean;
  index: number;
  onSelect: (id: number) => void;
  onViewDetails: (iface: Interface) => void;
  onEnable: (iface: Interface) => void;
  onDisable: (iface: Interface) => void;
  onDelete: (iface: Interface) => void;
  onReset: (iface: Interface) => void;
}

export function InterfaceRow({
  iface,
  isSelected,
  index,
  onSelect,
  onViewDetails,
  onEnable,
  onDisable,
  onDelete,
  onReset,
}: InterfaceRowProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showDisableDialog, setShowDisableDialog] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);

  const getStatusBadge = () => {
    switch (iface.status) {
      case "up":
        return (
          <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <Wifi className="mr-1 h-3 w-3" />
            Активен
          </Badge>
        );
      case "down":
        return (
          <Badge className="bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
            <WifiOff className="mr-1 h-3 w-3" />
            Неактивен
          </Badge>
        );
      case "admin-down":
        return (
          <Badge className="bg-gray-100 text-gray-700 dark:bg-gray-950 dark:text-gray-300">
            <WifiOff className="mr-1 h-3 w-3" />
            Отключен
          </Badge>
        );
    }
  };

  const handleCopyName = () => {
    navigator.clipboard.writeText(iface.name);
    toast.success("Скопировано", {
      description: `Имя интерфейса: ${iface.name}`,
    });
  };

  const handleEnable = () => {
    onEnable(iface);
    toast.success("Интерфейс включен", {
      description: `${iface.name} теперь активен`,
    });
  };

  const handleDisable = () => {
    setShowDisableDialog(false);
    onDisable(iface);
    toast.warning("Интерфейс отключен", {
      description: `${iface.name} был отключен`,
    });
  };

  const handleReset = () => {
    setShowResetDialog(false);
    onReset(iface);
    toast.info("Статистика сброшена", {
      description: `Счётчики ${iface.name} обнулены`,
    });
  };

  const handleDelete = () => {
    setShowDeleteDialog(false);
    onDelete(iface);
    toast.error("Интерфейс удалён", {
      description: `${iface.name} был удалён из мониторинга`,
    });
  };

  return (
    <>
      <TableRow
        className="group cursor-pointer hover:bg-muted/50"
        onClick={() => onViewDetails(iface)}
      >
        {/* Checkbox */}
        <TableCell onClick={(e) => e.stopPropagation()}>
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => onSelect(iface.id)}
          />
        </TableCell>

        {/* Interface Name */}
        <TableCell className="font-medium">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Signal className="h-4 w-4 text-muted-foreground" />
              <span>{iface.name}</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5 opacity-0 group-hover:opacity-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopyName();
                      }}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Копировать имя</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            {iface.description && (
              <p className="text-xs text-muted-foreground">
                {iface.description}
              </p>
            )}
            {iface.alias && (
              <p className="text-xs text-muted-foreground font-mono">
                {iface.alias}
              </p>
            )}
          </div>
        </TableCell>

        {/* Device */}
        <TableCell>{iface.device_name}</TableCell>

        {/* Status */}
        <TableCell>
          <div className="space-y-1">
            {getStatusBadge()}
            <p className="text-xs text-muted-foreground">{iface.speed_text}</p>
          </div>
        </TableCell>

        {/* Utilization */}
        <TableCell>
          <InterfaceUtilization utilization={iface.utilization} />
        </TableCell>

        {/* RX/TX */}
        <TableCell>
          <InterfaceTraffic rxRate={iface.rx_rate} txRate={iface.tx_rate} />
        </TableCell>

        {/* Errors */}
        <TableCell>
          {iface.errors + iface.drops > 0 ? (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="text-sm cursor-help">
                    <span className="text-red-600">
                      {iface.errors + iface.drops}
                    </span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <div className="space-y-1">
                    <p>Ошибки: {iface.errors}</p>
                    <p>Потери: {iface.drops}</p>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : (
            <span className="text-muted-foreground text-sm">0</span>
          )}
        </TableCell>

        {/* Sparkline */}
        <TableCell>
          {iface.history && (
            <InterfaceSparkline
              history={iface.history}
              isActive={iface.status === "up"}
            />
          )}
        </TableCell>

        {/* Actions */}
        <TableCell className="text-right">
          <div className="flex items-center justify-end gap-1">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewDetails(iface);
                    }}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Подробнее</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <DropdownMenu>
              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {iface.status === "admin-down" ? (
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEnable();
                    }}
                  >
                    <Power className="mr-2 h-4 w-4 text-emerald-600" />
                    Включить
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDisableDialog(true);
                    }}
                  >
                    <PowerOff className="mr-2 h-4 w-4 text-orange-600" />
                    Отключить
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewDetails(iface);
                  }}
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Настройки
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowResetDialog(true);
                  }}
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Сбросить счётчики
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowDeleteDialog(true);
                  }}
                  className="text-red-600"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Удалить
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </TableCell>
      </TableRow>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Удалить интерфейс?</AlertDialogTitle>
            <AlertDialogDescription>
              Вы уверены, что хотите удалить <strong>{iface.name}</strong> из
              мониторинга? Это действие нельзя отменить. Вся история и
              статистика будут удалены.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Удалить
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Disable Confirmation Dialog */}
      <AlertDialog
        open={showDisableDialog}
        onOpenChange={setShowDisableDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Отключить интерфейс?</AlertDialogTitle>
            <AlertDialogDescription>
              Вы уверены, что хотите отключить <strong>{iface.name}</strong>?
              Интерфейс перестанет передавать трафик.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDisable}
              className="bg-orange-600 hover:bg-orange-700"
            >
              Отключить
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reset Stats Confirmation Dialog */}
      <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Сбросить счётчики?</AlertDialogTitle>
            <AlertDialogDescription>
              Вы уверены, что хотите сбросить счётчики интерфейса{" "}
              <strong>{iface.name}</strong>? Текущая статистика (пакеты, байты,
              ошибки) будет обнулена.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction onClick={handleReset}>
              Сбросить
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}