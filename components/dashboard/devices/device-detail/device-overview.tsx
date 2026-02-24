"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Activity,
  HardDrive,
  Thermometer,
  Wifi,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { TopologyDevice } from "@/components/dashboard/topology/types";

interface DeviceOverviewProps {
  device: TopologyDevice;
}

export function DeviceOverview({ device }: DeviceOverviewProps) {
  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* CPU Usage */}
        {device.cpu_usage !== undefined && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Использование CPU
              </CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{device.cpu_usage}%</div>
              <Progress
                value={device.cpu_usage}
                className="mt-2"
                indicatorClassName={
                  device.cpu_usage > 80
                    ? "bg-red-500"
                    : device.cpu_usage > 60
                    ? "bg-yellow-500"
                    : "bg-emerald-500"
                }
              />
              <p className="text-xs text-muted-foreground mt-2">
                {device.cpu_usage > 80
                  ? "Высокая нагрузка"
                  : device.cpu_usage > 60
                  ? "Средняя нагрузка"
                  : "Нормальная нагрузка"}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Memory Usage */}
        {device.memory_usage !== undefined && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Использование RAM
              </CardTitle>
              <HardDrive className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{device.memory_usage}%</div>
              <Progress
                value={device.memory_usage}
                className="mt-2"
                indicatorClassName={
                  device.memory_usage > 80
                    ? "bg-red-500"
                    : device.memory_usage > 60
                    ? "bg-yellow-500"
                    : "bg-emerald-500"
                }
              />
              <p className="text-xs text-muted-foreground mt-2">
                {device.memory_usage > 80
                  ? "Критичный уровень"
                  : device.memory_usage > 60
                  ? "Повышенное использование"
                  : "В пределах нормы"}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Temperature */}
        {device.temperature !== undefined && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Температура</CardTitle>
              <Thermometer className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{device.temperature}°C</div>
              <Progress
                value={(device.temperature / 100) * 100}
                className="mt-2"
                indicatorClassName={
                  device.temperature > 70
                    ? "bg-red-500"
                    : device.temperature > 50
                    ? "bg-yellow-500"
                    : "bg-blue-500"
                }
              />
              <p className="text-xs text-muted-foreground mt-2">
                {device.temperature > 70
                  ? "Высокая температура"
                  : device.temperature > 50
                  ? "Нормальная температура"
                  : "Низкая температура"}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Ports Status */}
        {device.total_ports !== undefined && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Порты</CardTitle>
              <Wifi className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {device.active_ports}/{device.total_ports}
              </div>
              <Progress
                value={
                  ((device.active_ports || 0) / device.total_ports) * 100
                }
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Активных портов
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Detailed Information */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Device Information */}
        <Card>
          <CardHeader>
            <CardTitle>Информация об устройстве</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Название:</span>
                <span className="font-medium">{device.name}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">IP адрес:</span>
                <span className="font-medium font-mono text-sm">
                  {device.ip_address}
                </span>
              </div>

              {device.mac_address && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">MAC адрес:</span>
                  <span className="font-medium font-mono text-sm">
                    {device.mac_address}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-muted-foreground">Тип устройства:</span>
                <span className="font-medium capitalize">{device.type}</span>
              </div>

              {device.vendor && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Производитель:</span>
                  <span className="font-medium">{device.vendor}</span>
                </div>
              )}

              {device.model && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Модель:</span>
                  <span className="font-medium">{device.model}</span>
                </div>
              )}

              {device.os_version && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Версия ОС:</span>
                  <span className="font-medium">{device.os_version}</span>
                </div>
              )}

              {device.location && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Расположение:</span>
                  <span className="font-medium">{device.location}</span>
                </div>
              )}

              {device.vlan !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">VLAN:</span>
                  <Badge variant="secondary">VLAN {device.vlan}</Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Services & Features */}
        <Card>
          <CardHeader>
            <CardTitle>Сервисы и возможности</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Мониторинг:</span>
                <div className="flex items-center gap-2">
                  {device.monitoring_enabled ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span className="text-sm font-medium">Включен</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-red-500" />
                      <span className="text-sm font-medium">Выключен</span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">SNMP:</span>
                <div className="flex items-center gap-2">
                  {device.snmp_enabled ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span className="text-sm font-medium">Включен</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-red-500" />
                      <span className="text-sm font-medium">Выключен</span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">SSH:</span>
                <div className="flex items-center gap-2">
                  {device.ssh_enabled ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span className="text-sm font-medium">Включен</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-red-500" />
                      <span className="text-sm font-medium">Выключен</span>
                    </>
                  )}
                </div>
              </div>

              {device.uptime && (
                <div className="flex justify-between pt-4 border-t">
                  <span className="text-muted-foreground">Uptime:</span>
                  <span className="font-medium">{device.uptime}</span>
                </div>
              )}

              {device.total_ports !== undefined && (
                <>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Всего портов:</span>
                    <span className="font-medium">{device.total_ports}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Активных:</span>
                    <span className="font-medium text-emerald-600">
                      {device.active_ports}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Неактивных:</span>
                    <span className="font-medium text-muted-foreground">
                      {device.total_ports - (device.active_ports || 0)}
                    </span>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts / Warnings */}
      {(device.status === "warning" || device.status === "offline") && (
        <Card className="border-yellow-500 bg-yellow-50 dark:bg-yellow-950">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              Предупреждения
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {device.status === "offline" && (
                <div className="flex items-center gap-2 text-sm">
                  <XCircle className="h-4 w-4 text-red-500" />
                  <span>Устройство недоступно</span>
                </div>
              )}
              {device.cpu_usage !== undefined && device.cpu_usage > 80 && (
                <div className="flex items-center gap-2 text-sm">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span>Высокая загрузка CPU: {device.cpu_usage}%</span>
                </div>
              )}
              {device.memory_usage !== undefined &&
                device.memory_usage > 80 && (
                  <div className="flex items-center gap-2 text-sm">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <span>
                      Высокая загрузка памяти: {device.memory_usage}%
                    </span>
                  </div>
                )}
              {device.temperature !== undefined && device.temperature > 70 && (
                <div className="flex items-center gap-2 text-sm">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span>Высокая температура: {device.temperature}°C</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}