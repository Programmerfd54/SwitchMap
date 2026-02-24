"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/animate-ui/components/radix/tabs";
import {
  X,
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
  Cable,
  Copy,
  Settings,
  BarChart3,
} from "lucide-react";
import { SlidingNumber } from "@/components/animate-ui/primitives/texts/sliding-number";
import { TopologyDevice, DeviceType } from "./types";
import { toast } from "sonner";

interface DeviceDetailPanelProps {
  device: TopologyDevice | null;
  onClose: () => void;
}

const getDeviceIcon = (type: DeviceType) => {
  const iconClass = "h-5 w-5";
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

const getStatusBadge = (status: "online" | "offline" | "warning") => {
  switch (status) {
    case "online":
      return (
        <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
          <CheckCircle2 className="mr-1 h-3 w-3" />
          Онлайн
        </Badge>
      );
    case "warning":
      return (
        <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300">
          <AlertTriangle className="mr-1 h-3 w-3" />
          Предупреждение
        </Badge>
      );
    case "offline":
      return (
        <Badge className="bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
          <XCircle className="mr-1 h-3 w-3" />
          Офлайн
        </Badge>
      );
  }
};

export function DeviceDetailPanel({
  device,
  onClose,
}: DeviceDetailPanelProps) {
  if (!device) return null;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Скопировано", {
      description: `${label}: ${text}`,
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 h-full w-[400px] bg-background border-l shadow-2xl z-50 overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-background border-b p-4 space-y-3 z-10">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="text-primary">
                {getDeviceIcon(device.type)}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-lg truncate">{device.name}</h2>
                <p className="text-sm text-muted-foreground">{device.ip_address}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2">
            {getStatusBadge(device.status)}
            {device.uptime && (
              <span className="text-xs text-muted-foreground">
                Uptime: {device.uptime}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <Tabs defaultValue="overview">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Обзор</TabsTrigger>
              <TabsTrigger value="performance">Метрики</TabsTrigger>
              <TabsTrigger value="interfaces">Порты</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-4 mt-4">
              {/* Basic Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Основная информация</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">IP адрес:</span>
                    <div className="flex items-center gap-1">
                      <span className="font-mono">{device.ip_address}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-5 w-5"
                        onClick={() => handleCopy(device.ip_address, "IP адрес")}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  {device.mac_address && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">MAC адрес:</span>
                      <span className="font-mono">{device.mac_address}</span>
                    </div>
                  )}

                  {device.hostname && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Hostname:</span>
                      <span>{device.hostname}</span>
                    </div>
                  )}

                  {device.location && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Расположение:</span>
                      <span>{device.location}</span>
                    </div>
                  )}

                  {device.model && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Модель:</span>
                      <span>{device.model}</span>
                    </div>
                  )}

                  {device.vendor && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Производитель:</span>
                      <span>{device.vendor}</span>
                    </div>
                  )}

                  {device.os_version && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">ОС:</span>
                      <span>{device.os_version}</span>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Ports Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Cable className="h-4 w-4" />
                    Порты
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Всего:</span>
                      <span className="font-medium">{device.total_ports}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Активных:</span>
                      <span className="font-medium text-emerald-600">
                        {device.active_ports}
                      </span>
                    </div>
                    <Progress
                      value={(device.active_ports / device.total_ports) * 100}
                      className="h-2"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Monitoring */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Мониторинг</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">SNMP:</span>
                    <Badge variant={device.snmp_enabled ? "default" : "secondary"}>
                      {device.snmp_enabled ? "Включен" : "Выключен"}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">SSH:</span>
                    <Badge variant={device.ssh_enabled ? "default" : "secondary"}>
                      {device.ssh_enabled ? "Включен" : "Выключен"}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Мониторинг:</span>
                    <Badge variant={device.monitoring_enabled ? "default" : "secondary"}>
                      {device.monitoring_enabled ? "Включен" : "Выключен"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-4 mt-4">
              {/* CPU Usage */}
              {device.cpu_usage !== undefined && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Activity className="h-4 w-4" />
                      Загрузка CPU
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold">
                          <SlidingNumber number={device.cpu_usage} />%
                        </span>
                        <Badge
                          variant={
                            device.cpu_usage > 80
                              ? "destructive"
                              : device.cpu_usage > 60
                              ? "default"
                              : "secondary"
                          }
                        >
                          {device.cpu_usage > 80
                            ? "Высокая"
                            : device.cpu_usage > 60
                            ? "Средняя"
                            : "Низкая"}
                        </Badge>
                      </div>
                      <Progress value={device.cpu_usage} className="h-2" />
                    </div>

                    {/* CPU History */}
                    {device.cpu_history && (
                      <div className="mt-4">
                        <p className="text-xs text-muted-foreground mb-2">
                          История (последние 8 часов)
                        </p>
                        <div className="h-16 flex items-end gap-1">
                          {device.cpu_history.map((val, i) => (
                            <div
                              key={i}
                              className="flex-1 bg-primary rounded-t transition-all"
                              style={{ height: `${val}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Memory Usage */}
              {device.memory_usage !== undefined && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      <BarChart3 className="h-4 w-4" />
                      Использование памяти
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold">
                          <SlidingNumber number={device.memory_usage} />%
                        </span>
                        <Badge
                          variant={
                            device.memory_usage > 80
                              ? "destructive"
                              : device.memory_usage > 60
                              ? "default"
                              : "secondary"
                          }
                        >
                          {device.memory_usage > 80
                            ? "Высокая"
                            : device.memory_usage > 60
                            ? "Средняя"
                            : "Низкая"}
                        </Badge>
                      </div>
                      <Progress value={device.memory_usage} className="h-2" />
                    </div>

                    {/* Memory History */}
                    {device.memory_history && (
                      <div className="mt-4">
                        <p className="text-xs text-muted-foreground mb-2">
                          История (последние 8 часов)
                        </p>
                        <div className="h-16 flex items-end gap-1">
                          {device.memory_history.map((val, i) => (
                            <div
                              key={i}
                              className="flex-1 bg-primary rounded-t transition-all"
                              style={{ height: `${val}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Temperature */}
              {device.temperature !== undefined && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Температура</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold">
                        {device.temperature}°C
                      </span>
                      <Badge
                        variant={
                          device.temperature > 70
                            ? "destructive"
                            : device.temperature > 50
                            ? "default"
                            : "secondary"
                        }
                      >
                        {device.temperature > 70
                          ? "Горячо"
                          : device.temperature > 50
                          ? "Нормально"
                          : "Холодно"}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Interfaces Tab */}
            <TabsContent value="interfaces" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Информация о портах</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Всего портов</p>
                      <p className="text-2xl font-bold">{device.total_ports}</p>
                    </div>
                    <Cable className="h-8 w-8 text-muted-foreground" />
                  </div>

                  <div className="flex justify-between items-center p-3 bg-emerald-50 dark:bg-emerald-950 rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Активных</p>
                      <p className="text-2xl font-bold text-emerald-600">
                        {device.active_ports}
                      </p>
                    </div>
                    <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                  </div>

                  <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Неактивных</p>
                      <p className="text-2xl font-bold">
                        {device.total_ports - device.active_ports}
                      </p>
                    </div>
                    <XCircle className="h-8 w-8 text-muted-foreground" />
                  </div>

                  <Button className="w-full" variant="outline">
                    <Cable className="mr-2 h-4 w-4" />
                    Посмотреть все порты
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Actions */}
          <div className="mt-4 space-y-2">
            <Button className="w-full" variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Настройки устройства
            </Button>
            <Button className="w-full" variant="outline">
              <Activity className="mr-2 h-4 w-4" />
              Открыть мониторинг
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}