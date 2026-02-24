"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";
import { useWebSocket } from "@/lib/websocket-provider";

export type AlertSeverity = "info" | "warning" | "critical";
export type AlertType =
  | "device_down"
  | "device_up"
  | "high_cpu"
  | "high_memory"
  | "high_temperature"
  | "interface_down"
  | "interface_up"
  | "packet_loss"
  | "high_latency"
  | "config_change"
  | "firmware_update"
  | "security_breach"
  | "auth_failure";

export type Alert = {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  device_id: number;
  device_name: string;
  interface_name?: string;
  message: string;
  description?: string;
  value?: number;
  threshold?: number;
  timestamp: string;
  acknowledged: boolean;
  acknowledged_by?: string;
  acknowledged_at?: string;
};

interface AlertContextType {
  alerts: Alert[];
  unacknowledgedCount: number;
  acknowledgeAlert: (id: string) => void;
  acknowledgeAll: () => void;
  clearAlert: (id: string) => void;
  clearAll: () => void;
  addAlert: (alert: Omit<Alert, "id" | "acknowledged" | "timestamp">) => void;
}

const AlertContext = createContext<AlertContextType | null>(null);

export function useAlerts() {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error("useAlerts must be used within AlertProvider");
  }
  return context;
}

interface AlertProviderProps {
  children: React.ReactNode;
  maxAlerts?: number;
}

export function AlertProvider({
  children,
  maxAlerts = 100,
}: AlertProviderProps) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const { alerts: wsAlerts } = useWebSocket();

  // Add alerts from WebSocket
  useEffect(() => {
    if (wsAlerts.length > 0) {
      const latestWsAlert = wsAlerts[0];

      const newAlert: Alert = {
        id: `alert-${Date.now()}-${Math.random()}`,
        type: latestWsAlert.type,
        severity: latestWsAlert.severity,
        device_id: latestWsAlert.device_id,
        device_name: latestWsAlert.device_name,
        message: latestWsAlert.message,
        timestamp: latestWsAlert.timestamp,
        acknowledged: false,
      };

      setAlerts((prev) => [newAlert, ...prev].slice(0, maxAlerts));

      // Show toast based on severity
      if (newAlert.severity === "critical") {
        toast.error(newAlert.device_name, {
          description: newAlert.message,
        });
      } else if (newAlert.severity === "warning") {
        toast.warning(newAlert.device_name, {
          description: newAlert.message,
        });
      } else {
        toast.info(newAlert.device_name, {
          description: newAlert.message,
        });
      }
    }
  }, [wsAlerts, maxAlerts]);

  const addAlert = (
    alert: Omit<Alert, "id" | "acknowledged" | "timestamp">
  ) => {
    const newAlert: Alert = {
      ...alert,
      id: `alert-${Date.now()}-${Math.random()}`,
      timestamp: new Date().toISOString(),
      acknowledged: false,
    };

    setAlerts((prev) => [newAlert, ...prev].slice(0, maxAlerts));

    // Show toast
    if (newAlert.severity === "critical") {
      toast.error(newAlert.device_name, {
        description: newAlert.message,
      });
    } else if (newAlert.severity === "warning") {
      toast.warning(newAlert.device_name, {
        description: newAlert.message,
      });
    } else {
      toast.info(newAlert.device_name, {
        description: newAlert.message,
      });
    }
  };

  const acknowledgeAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id
          ? {
              ...alert,
              acknowledged: true,
              acknowledged_by: "admin",
              acknowledged_at: new Date().toISOString(),
            }
          : alert
      )
    );

    toast.success("Алерт подтверждён", {
      description: "Алерт был помечен как прочитанный",
    });
  };

  const acknowledgeAll = () => {
    const unacknowledgedAlerts = alerts.filter((a) => !a.acknowledged);

    setAlerts((prev) =>
      prev.map((alert) =>
        !alert.acknowledged
          ? {
              ...alert,
              acknowledged: true,
              acknowledged_by: "admin",
              acknowledged_at: new Date().toISOString(),
            }
          : alert
      )
    );

    toast.success("Все алерты подтверждены", {
      description: `Подтверждено алертов: ${unacknowledgedAlerts.length}`,
    });
  };

  const clearAlert = (id: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id));

    toast.info("Алерт удалён");
  };

  const clearAll = () => {
    const count = alerts.length;
    setAlerts([]);

    toast.info("Все алерты удалены", {
      description: `Удалено алертов: ${count}`,
    });
  };

  const unacknowledgedCount = alerts.filter((a) => !a.acknowledged).length;

  const value: AlertContextType = {
    alerts,
    unacknowledgedCount,
    acknowledgeAlert,
    acknowledgeAll,
    clearAlert,
    clearAll,
    addAlert,
  };

  return (
    <AlertContext.Provider value={value}>{children}</AlertContext.Provider>
  );
}