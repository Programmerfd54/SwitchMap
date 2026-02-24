"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAlerts } from "@/lib/alert-provider";
import {
  AlertCircle,
  AlertTriangle,
  Info,
  Wifi,
  WifiOff,
  Activity,
  Thermometer,
  Shield,
  Database,
} from "lucide-react";

export default function TestAlertsPage() {
  const { addAlert } = useAlerts();

  const generateAlert = (type: string) => {
    const alerts = {
      critical_device_down: {
        type: "device_down" as const,
        severity: "critical" as const,
        device_id: 1,
        device_name: "Core-Switch-01",
        message: "Устройство недоступно",
        description: "Устройство не отвечает на SNMP запросы более 5 минут",
      },
      warning_high_cpu: {
        type: "high_cpu" as const,
        severity: "warning" as const,
        device_id: 2,
        device_name: "Router-02",
        message: "Высокая загрузка CPU: 95%",
        description: "CPU загружен на 95%, рекомендуется проверить процессы",
        value: 95,
        threshold: 80,
      },
      info_device_up: {
        type: "device_up" as const,
        severity: "info" as const,
        device_id: 1,
        device_name: "Core-Switch-01",
        message: "Устройство снова онлайн",
        description: "Устройство восстановило связь",
      },
      critical_interface_down: {
        type: "interface_down" as const,
        severity: "critical" as const,
        device_id: 1,
        device_name: "Core-Switch-01",
        interface_name: "GigabitEthernet0/1",
        message: "Интерфейс GigabitEthernet0/1 недоступен",
        description: "Критический uplink интерфейс отключен",
      },
      warning_high_memory: {
        type: "high_memory" as const,
        severity: "warning" as const,
        device_id: 3,
        device_name: "Switch-03",
        message: "Высокое использование памяти: 88%",
        value: 88,
        threshold: 85,
      },
      critical_high_temperature: {
        type: "high_temperature" as const,
        severity: "critical" as const,
        device_id: 4,
        device_name: "Router-04",
        message: "Критическая температура: 75°C",
        description: "Температура превысила безопасный порог",
        value: 75,
        threshold: 70,
      },
      warning_packet_loss: {
        type: "packet_loss" as const,
        severity: "warning" as const,
        device_id: 5,
        device_name: "Access-Point-05",
        message: "Потери пакетов: 15%",
        description: "Обнаружены значительные потери пакетов",
        value: 15,
        threshold: 5,
      },
      info_firmware_update: {
        type: "firmware_update" as const,
        severity: "info" as const,
        device_id: 6,
        device_name: "Switch-06",
        message: "Доступно обновление прошивки",
        description: "Новая версия прошивки 2.5.1 доступна для установки",
      },
      critical_security_breach: {
        type: "security_breach" as const,
        severity: "critical" as const,
        device_id: 7,
        device_name: "Firewall-01",
        message: "Обнаружена попытка взлома",
        description: "Множественные неудачные попытки авторизации с IP 192.168.1.100",
      },
      warning_config_change: {
        type: "config_change" as const,
        severity: "warning" as const,
        device_id: 2,
        device_name: "Router-02",
        message: "Конфигурация устройства изменена",
        description: "Пользователь admin изменил конфигурацию",
      },
    };

    const alert = alerts[type as keyof typeof alerts];
    if (alert) {
      addAlert(alert);
    }
  };

  const testButtons = [
    {
      type: "critical_device_down",
      label: "Device Down",
      icon: <WifiOff className="mr-2 h-4 w-4" />,
      variant: "destructive" as const,
    },
    {
      type: "warning_high_cpu",
      label: "High CPU",
      icon: <Activity className="mr-2 h-4 w-4" />,
      variant: "default" as const,
    },
    {
      type: "info_device_up",
      label: "Device Up",
      icon: <Wifi className="mr-2 h-4 w-4" />,
      variant: "outline" as const,
    },
    {
      type: "critical_interface_down",
      label: "Interface Down",
      icon: <AlertCircle className="mr-2 h-4 w-4" />,
      variant: "destructive" as const,
    },
    {
      type: "warning_high_memory",
      label: "High Memory",
      icon: <Database className="mr-2 h-4 w-4" />,
      variant: "default" as const,
    },
    {
      type: "critical_high_temperature",
      label: "High Temp",
      icon: <Thermometer className="mr-2 h-4 w-4" />,
      variant: "destructive" as const,
    },
    {
      type: "warning_packet_loss",
      label: "Packet Loss",
      icon: <AlertTriangle className="mr-2 h-4 w-4" />,
      variant: "default" as const,
    },
    {
      type: "info_firmware_update",
      label: "Firmware Update",
      icon: <Info className="mr-2 h-4 w-4" />,
      variant: "outline" as const,
    },
    {
      type: "critical_security_breach",
      label: "Security Breach",
      icon: <Shield className="mr-2 h-4 w-4" />,
      variant: "destructive" as const,
    },
    {
      type: "warning_config_change",
      label: "Config Changed",
      icon: <AlertTriangle className="mr-2 h-4 w-4" />,
      variant: "default" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Test Alerts</h1>
        <p className="text-muted-foreground">
          Генерация тестовых алертов для проверки системы
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Сгенерировать тестовые алерты</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {testButtons.map((button) => (
              <Button
                key={button.type}
                variant={button.variant}
                onClick={() => generateAlert(button.type)}
              >
                {button.icon}
                {button.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Инструкция</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm">
            1. Нажми на любую кнопку чтобы сгенерировать тестовый алерт
          </p>
          <p className="text-sm">
            2. Увидишь toast уведомление (цветное, правый верхний угол)
          </p>
          <p className="text-sm">
            3. Проверь badge в header (красный кружок на колокольчике)
          </p>
          <p className="text-sm">
            4. Открой dropdown уведомлений (кликни на колокольчик)
          </p>
          <p className="text-sm">
            5. Перейди на страницу /dashboard/alerts чтобы увидеть все алерты
          </p>
        </CardContent>
      </Card>
    </div>
  );
}