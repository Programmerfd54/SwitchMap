"use client";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  CheckCircle2,
  XCircle,
  Info,
  AlertTriangle,
  Loader2,
  Network,
  Server,
  Wifi,
  Router,
  Database,
  Cable,
  Activity,
  Shield,
} from "lucide-react";

export function SonnerExamples() {
  return (
    <div className="space-y-6 p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-3xl font-bold">🎨 Sonner Toast Examples</h2>
        <p className="text-muted-foreground">
          Красивые цветные уведомления для Network Management System
        </p>
      </div>

      {/* Basic Types - Now with colors! */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">Базовые типы (с цветами)</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {/* Success - Green */}
          <Button
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={() => {
              toast.success("Device connected!", {
                description: "Successfully connected to Router-01",
              });
            }}
          >
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Success (Green)
          </Button>

          {/* Error - Red */}
          <Button
            className="bg-red-600 hover:bg-red-700 text-white"
            onClick={() => {
              toast.error("Connection failed", {
                description: "Unable to reach device 192.168.1.1",
              });
            }}
          >
            <XCircle className="mr-2 h-4 w-4" />
            Error (Red)
          </Button>

          {/* Warning - Amber/Yellow */}
          <Button
            className="bg-amber-600 hover:bg-amber-700 text-white"
            onClick={() => {
              toast.warning("High CPU usage", {
                description: "Router-01: CPU at 95%",
              });
            }}
          >
            <AlertTriangle className="mr-2 h-4 w-4" />
            Warning (Yellow)
          </Button>

          {/* Info - Blue */}
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => {
              toast.info("Network scan started", {
                description: "Scanning 192.168.1.0/24 subnet",
              });
            }}
          >
            <Info className="mr-2 h-4 w-4" />
            Info (Blue)
          </Button>
        </div>
      </div>

      {/* Loading State */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">Loading состояние</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Button
            variant="outline"
            onClick={() => {
              toast.loading("Collecting SNMP data...", {
                description: "This may take a few moments",
              });
            }}
          >
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Simple Loading
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              const id = toast.loading("Connecting to device...");
              setTimeout(() => {
                toast.success("Connected successfully!", { id });
              }, 2000);
            }}
          >
            <Loader2 className="mr-2 h-4 w-4" />
            Loading → Success
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              const id = toast.loading("Attempting connection...");
              setTimeout(() => {
                toast.error("Connection timeout", { id });
              }, 2000);
            }}
          >
            <Loader2 className="mr-2 h-4 w-4" />
            Loading → Error
          </Button>
        </div>
      </div>

      {/* Promise Toast */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">Promise Toast (автоматические переходы)</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Button
            variant="outline"
            onClick={() => {
              const promise = () =>
                new Promise((resolve) => 
                  setTimeout(() => resolve({ devices: 24 }), 2500)
                );

              toast.promise(promise, {
                loading: "Scanning network...",
                success: (data: any) => `Found ${data.devices} devices!`,
                error: "Scan failed",
              });
            }}
          >
            <Network className="mr-2 h-4 w-4" />
            Network Scan
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              const promise = () =>
                new Promise((_, reject) => 
                  setTimeout(() => reject(new Error("Timeout")), 2000)
                );

              toast.promise(promise, {
                loading: "Backing up config...",
                success: "Backup completed",
                error: "Backup failed",
              });
            }}
          >
            <Database className="mr-2 h-4 w-4" />
            Failed Backup
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              const promise = () =>
                new Promise((resolve) => 
                  setTimeout(() => resolve({ updated: 48 }), 3000)
                );

              toast.promise(promise, {
                loading: "Updating firmware...",
                success: (data: any) => `Updated ${data.updated} devices`,
                error: "Update failed",
              });
            }}
          >
            <Server className="mr-2 h-4 w-4" />
            Firmware Update
          </Button>
        </div>
      </div>

      {/* With Actions */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">С кнопками действий</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Button
            variant="outline"
            onClick={() => {
              toast.success("Configuration saved", {
                description: "All changes have been applied",
                action: {
                  label: "View",
                  onClick: () => toast.info("Opening configuration..."),
                },
              });
            }}
          >
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Success + Action
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              toast.error("Failed to update device", {
                description: "Connection to 192.168.1.1 lost",
                action: {
                  label: "Retry",
                  onClick: () => {
                    toast.loading("Retrying...");
                    setTimeout(() => toast.success("Connected!"), 1500);
                  },
                },
              });
            }}
          >
            <XCircle className="mr-2 h-4 w-4" />
            Error + Retry
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              toast.warning("Port flapping detected", {
                description: "Port 24 on Switch-02 is unstable",
                action: {
                  label: "Investigate",
                  onClick: () => toast.info("Opening port diagnostics..."),
                },
              });
            }}
          >
            <AlertTriangle className="mr-2 h-4 w-4" />
            Warning + Action
          </Button>
        </div>
      </div>

      {/* Network Specific Examples */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">🌐 Network Management примеры</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {/* Device Discovery */}
          <Button
            variant="outline"
            onClick={() => {
              toast.success("Device discovered", {
                description: "Found Cisco Catalyst 2960 on port 12",
                icon: <Wifi className="h-4 w-4" />,
              });
            }}
          >
            <Wifi className="mr-2 h-4 w-4" />
            Device Discovery
          </Button>

          {/* Link Down */}
          <Button
            variant="outline"
            onClick={() => {
              toast.error("Link Down", {
                description: "Connection lost to Core-Switch-01",
                icon: <Cable className="h-4 w-4" />,
                action: {
                  label: "Details",
                  onClick: () => toast.info("Checking interface status..."),
                },
              });
            }}
          >
            <Cable className="mr-2 h-4 w-4" />
            Link Down Alert
          </Button>

          {/* High Traffic */}
          <Button
            variant="outline"
            onClick={() => {
              toast.warning("High traffic detected", {
                description: "Port utilization: 98% on Gi0/24",
                icon: <Activity className="h-4 w-4" />,
              });
            }}
          >
            <Activity className="mr-2 h-4 w-4" />
            Traffic Alert
          </Button>

          {/* Security */}
          <Button
            variant="outline"
            onClick={() => {
              toast.error("Security violation", {
                description: "Unauthorized MAC detected on port 8",
                icon: <Shield className="h-4 w-4" />,
                action: {
                  label: "Block",
                  onClick: () => toast.success("Port disabled"),
                },
              });
            }}
          >
            <Shield className="mr-2 h-4 w-4" />
            Security Alert
          </Button>

          {/* Router Status */}
          <Button
            variant="outline"
            onClick={() => {
              toast.info("Router status updated", {
                description: "All BGP peers are up and running",
                icon: <Router className="h-4 w-4" />,
              });
            }}
          >
            <Router className="mr-2 h-4 w-4" />
            Router Status
          </Button>

          {/* Backup Complete */}
          <Button
            variant="outline"
            onClick={() => {
              toast.success("Backup completed", {
                description: "All 48 device configs backed up",
                icon: <Database className="h-4 w-4" />,
              });
            }}
          >
            <Database className="mr-2 h-4 w-4" />
            Backup Success
          </Button>
        </div>
      </div>

      {/* Multiple Toasts Demo */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">Последовательность уведомлений</h3>
        <Button
          size="lg"
          variant="outline"
          className="w-full"
          onClick={() => {
            toast.info("Starting network scan...");
            
            setTimeout(() => {
              toast.loading("Scanning subnet 192.168.1.0/24...");
            }, 800);
            
            setTimeout(() => {
              toast.warning("Found 3 unauthorized devices", {
                description: "MAC addresses not in whitelist",
              });
            }, 2500);
            
            setTimeout(() => {
              toast.success("Scan complete!", {
                description: "Total devices: 24 (3 unauthorized)",
                action: {
                  label: "View Report",
                  onClick: () => toast.info("Opening report..."),
                },
              });
            }, 4000);
          }}
        >
          <Network className="mr-2 h-5 w-5" />
          Запустить полное сканирование (демо)
        </Button>
      </div>

      {/* Color Guide */}
      <div className="mt-8 rounded-lg border p-6 space-y-4">
        <h3 className="text-lg font-semibold">🎨 Цветовая схема:</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-emerald-500" />
              <span className="font-medium">Success (Зелёный)</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Используй для успешных операций: подключения, сохранения, завершения задач
            </p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-red-500" />
              <span className="font-medium">Error (Красный)</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Используй для критических ошибок: отказы соединений, сбои операций
            </p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-amber-500" />
              <span className="font-medium">Warning (Жёлтый)</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Используй для предупреждений: высокая нагрузка, нестабильность
            </p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-blue-500" />
              <span className="font-medium">Info (Синий)</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Используй для информации: статусы, уведомления, обновления
            </p>
          </div>
        </div>
      </div>

      {/* Best Practices */}
      <div className="mt-8 rounded-lg border p-6 space-y-2">
        <h3 className="text-lg font-semibold">💡 Best Practices:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
          <li>Используй <code className="text-foreground">toast.success()</code> с зелёным для успешных операций</li>
          <li>Используй <code className="text-foreground">toast.error()</code> с красным для критических ошибок</li>
          <li>Используй <code className="text-foreground">toast.warning()</code> с жёлтым для предупреждений</li>
          <li>Используй <code className="text-foreground">toast.info()</code> с синим для информационных сообщений</li>
          <li>Используй <code className="text-foreground">toast.loading()</code> для процессов загрузки</li>
          <li>Используй <code className="text-foreground">toast.promise()</code> для автоматических переходов</li>
          <li>Добавляй <code className="text-foreground">action</code> для важных действий (Retry, View, etc.)</li>
          <li>Добавляй кастомные <code className="text-foreground">icon</code> для лучшей визуальной идентификации</li>
        </ul>
      </div>
    </div>
  );
}