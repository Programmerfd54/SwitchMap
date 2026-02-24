"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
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
  TrendingDown,
  TrendingUp,
  Settings,
  Eye,
  Power,
  PowerOff,
  RefreshCw,
  Trash2,
  Copy,
  Activity,
  Wifi,
  WifiOff,
} from "lucide-react";
import { SlidingNumber } from "@/components/animate-ui/primitives/texts/sliding-number";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/animate-ui/components/radix/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/animate-ui/components/radix/tabs";
import { toast } from "sonner";
import { Interface } from "./types";

interface InterfaceDetailSheetProps {
  iface: Interface | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEnable?: (iface: Interface) => void;
  onDisable?: (iface: Interface) => void;
  onReset?: (iface: Interface) => void;
  onDelete?: (iface: Interface) => void;
}

export function InterfaceDetailSheet({
  iface,
  open,
  onOpenChange,
  onEnable,
  onDisable,
  onReset,
  onDelete,
}: InterfaceDetailSheetProps) {
  const [showDisableDialog, setShowDisableDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);

  if (!iface) return null;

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

  const getUtilizationColor = (util: number) => {
    if (util >= 80) return "text-red-600 dark:text-red-400";
    if (util >= 50) return "text-orange-600 dark:text-orange-400";
    return "text-emerald-600 dark:text-emerald-400";
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Скопировано", {
      description: `${label}: ${text}`,
    });
  };

  const handleEnable = () => {
    if (onEnable) {
      onEnable(iface);
      toast.success("Интерфейс включен", {
        description: `${iface.name} теперь активен`,
      });
    }
  };

  const handleDisable = () => {
    setShowDisableDialog(false);
    if (onDisable) {
      onDisable(iface);
      toast.warning("Интерфейс отключен", {
        description: `${iface.name} был отключен`,
      });
    }
  };

  const handleReset = () => {
    setShowResetDialog(false);
    if (onReset) {
      onReset(iface);
      toast.info("Статистика сброшена", {
        description: `Счётчики ${iface.name} обнулены`,
      });
    }
  };

  const handleDelete = () => {
    setShowDeleteDialog(false);
    if (onDelete) {
      onDelete(iface);
      onOpenChange(false);
      toast.error("Интерфейс удалён", {
        description: `${iface.name} был удалён из мониторинга`,
      });
    }
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Signal className="h-5 w-5" />
              {iface.name}
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => handleCopy(iface.name, "Имя интерфейса")}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </SheetTitle>
            <SheetDescription>
              {iface.device_name}
              {iface.description && ` • ${iface.description}`}
            </SheetDescription>
          </SheetHeader>

          <Tabs defaultValue="overview" className="mt-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Обзор</TabsTrigger>
              <TabsTrigger value="traffic">Трафик</TabsTrigger>
              <TabsTrigger value="settings">Настройки</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Status */}
              <div>
                <h3 className="text-sm font-medium mb-3">Статус</h3>
                <div className="flex items-center gap-4">
                  {getStatusBadge()}
                  <span className="text-sm text-muted-foreground">
                    Обновлено: {iface.last_updated}
                  </span>
                </div>
              </div>

              {/* Utilization */}
              <div>
                <h3 className="text-sm font-medium mb-3">
                  Утилизация канала
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-2xl font-bold ${getUtilizationColor(
                        iface.utilization
                      )}`}
                    >
                      <SlidingNumber number={iface.utilization} />%
                    </span>
                    <span className="text-sm text-muted-foreground">
                      из {iface.speed_text}
                    </span>
                  </div>
                  <Progress value={iface.utilization} className="h-3" />
                </div>
              </div>

              {/* Traffic Rates */}
              <div>
                <h3 className="text-sm font-medium mb-3">Текущий трафик</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <TrendingDown className="h-4 w-4 text-blue-600" />
                        Входящий (RX)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-blue-600">
                        <SlidingNumber number={iface.rx_rate} /> Mbps
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatBytes(iface.rx_bytes)} всего
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-emerald-600" />
                        Исходящий (TX)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-emerald-600">
                        <SlidingNumber number={iface.tx_rate} /> Mbps
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatBytes(iface.tx_bytes)} всего
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Packets */}
              <div>
                <h3 className="text-sm font-medium mb-3">Пакеты</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">RX Пакетов</p>
                    <p className="font-mono text-lg">
                      {iface.rx_packets.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">TX Пакетов</p>
                    <p className="font-mono text-lg">
                      {iface.tx_packets.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Errors */}
              <div>
                <h3 className="text-sm font-medium mb-3">Ошибки и потери</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Ошибки</p>
                    <p
                      className={`font-mono text-lg ${
                        iface.errors > 0
                          ? "text-red-600"
                          : "text-muted-foreground"
                      }`}
                    >
                      {iface.errors}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Потери</p>
                    <p
                      className={`font-mono text-lg ${
                        iface.drops > 0
                          ? "text-red-600"
                          : "text-muted-foreground"
                      }`}
                    >
                      {iface.drops}
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Traffic Tab */}
            <TabsContent value="traffic" className="space-y-6">
              {/* Traffic History */}
              {iface.history && (
                <div>
                  <h3 className="text-sm font-medium mb-3">
                    История утилизации
                  </h3>
                  <div className="h-48 flex items-end gap-2">
                    {iface.history.map((val, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-emerald-500 rounded-t transition-all hover:bg-emerald-600 cursor-pointer relative group"
                        style={{ height: `${val}%` }}
                        title={`${val}%`}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-background border rounded px-2 py-1 text-xs whitespace-nowrap">
                          {val}%
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>8ч назад</span>
                    <span>Сейчас</span>
                  </div>
                </div>
              )}

              {/* Total Traffic */}
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Всего получено</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">
                      {formatBytes(iface.rx_bytes)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {iface.rx_packets.toLocaleString()} пакетов
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Всего отправлено</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">
                      {formatBytes(iface.tx_bytes)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {iface.tx_packets.toLocaleString()} пакетов
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              {/* Interface Info */}
              <div>
                <h3 className="text-sm font-medium mb-3">
                  Информация об интерфейсе
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Имя:</span>
                    <span className="font-mono">{iface.name}</span>
                  </div>
                  {iface.alias && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Alias:</span>
                      <span className="font-mono">{iface.alias}</span>
                    </div>
                  )}
                  {iface.description && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Описание:</span>
                      <span>{iface.description}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Скорость:</span>
                    <span>{iface.speed_text}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Устройство:</span>
                    <span>{iface.device_name}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div>
                <h3 className="text-sm font-medium mb-3">Действия</h3>
                <div className="space-y-2">
                  {iface.status === "admin-down" ? (
                    <Button
                      className="w-full justify-start gap-2"
                      variant="outline"
                      onClick={handleEnable}
                    >
                      <Power className="h-4 w-4 text-emerald-600" />
                      Включить интерфейс
                    </Button>
                  ) : (
                    <Button
                      className="w-full justify-start gap-2"
                      variant="outline"
                      onClick={() => setShowDisableDialog(true)}
                    >
                      <PowerOff className="h-4 w-4 text-orange-600" />
                      Отключить интерфейс
                    </Button>
                  )}
                  <Button
                    className="w-full justify-start gap-2"
                    variant="outline"
                    onClick={() => setShowResetDialog(true)}
                  >
                    <RefreshCw className="h-4 w-4" />
                    Сбросить статистику
                  </Button>
                  <Button
                    className="w-full justify-start gap-2"
                    variant="outline"
                  >
                    <Activity className="h-4 w-4" />
                    Посмотреть графики
                  </Button>
                  <Button
                    className="w-full justify-start gap-2 text-red-600 hover:text-red-700"
                    variant="outline"
                    onClick={() => setShowDeleteDialog(true)}
                  >
                    <Trash2 className="h-4 w-4" />
                    Удалить из мониторинга
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </SheetContent>
      </Sheet>

      {/* Dialogs */}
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

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Удалить интерфейс?</AlertDialogTitle>
            <AlertDialogDescription>
              Вы уверены, что хотите удалить <strong>{iface.name}</strong> из
              мониторинга? Это действие нельзя отменить.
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

      <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Сбросить счётчики?</AlertDialogTitle>
            <AlertDialogDescription>
              Вы уверены, что хотите сбросить счётчики интерфейса{" "}
              <strong>{iface.name}</strong>? Текущая статистика будет обнулена.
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