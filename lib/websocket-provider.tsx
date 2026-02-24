"use client";

import { createContext, useContext, useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import io, { Socket } from "socket.io-client";

type WebSocketStatus = "connecting" | "connected" | "disconnected" | "error";

type DeviceUpdate = {
  id: number;
  status: "active" | "inactive" | "warning";
  cpu_usage?: number;
  memory_usage?: number;
  temperature?: number;
  last_seen: string;
};

type InterfaceUpdate = {
  id: number;
  device_id: number;
  status: "up" | "down";
  rx_bytes: number;
  tx_bytes: number;
};

type AlertEvent = {
  type: "device_down" | "high_cpu" | "high_memory" | "interface_down";
  device_id: number;
  device_name: string;
  message: string;
  severity: "info" | "warning" | "critical";
  timestamp: string;
};

interface WebSocketContextType {
  status: WebSocketStatus;
  isConnected: boolean;
  deviceUpdates: DeviceUpdate[];
  interfaceUpdates: InterfaceUpdate[];
  alerts: AlertEvent[];
  subscribe: (event: string, callback: (data: any) => void) => void;
  unsubscribe: (event: string) => void;
}

const WebSocketContext = createContext<WebSocketContextType | null>(null);

export function useWebSocket() {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error("useWebSocket must be used within WebSocketProvider");
  }
  return context;
}

interface WebSocketProviderProps {
  children: React.ReactNode;
  url?: string;
  enabled?: boolean;
}

export function WebSocketProvider({
  children,
  url = process.env.NEXT_PUBLIC_WS_URL || "http://localhost:8080",
  enabled = !!process.env.NEXT_PUBLIC_WS_URL,
}: WebSocketProviderProps) {
  const [status, setStatus] = useState<WebSocketStatus>("disconnected");
  const [deviceUpdates, setDeviceUpdates] = useState<DeviceUpdate[]>([]);
  const [interfaceUpdates, setInterfaceUpdates] = useState<InterfaceUpdate[]>([]);
  const [alerts, setAlerts] = useState<AlertEvent[]>([]);
  const socketRef = useRef<Socket | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const maxReconnectAttempts = 5;

  useEffect(() => {
    if (!enabled) return;

    const connectWebSocket = () => {
      try {
        setStatus("connecting");

        // Create socket connection
        const socket = io(url, {
          transports: ["websocket", "polling"],
          reconnection: true,
          reconnectionDelay: 1000,
          reconnectionDelayMax: 5000,
          reconnectionAttempts: maxReconnectAttempts,
        });

        socketRef.current = socket;

        // Connection successful
        socket.on("connect", () => {
          console.log("WebSocket connected");
          setStatus("connected");
          reconnectAttemptsRef.current = 0;

          toast.success("Подключено к серверу", {
            description: "Real-time обновления активны",
          });
        });

        // Connection error
        socket.on("connect_error", (error) => {
          console.error("WebSocket connection error:", error);
          setStatus("error");

          if (reconnectAttemptsRef.current === 0) {
            toast.error("Ошибка подключения", {
              description: "Не удалось подключиться к WebSocket серверу",
            });
          }

          reconnectAttemptsRef.current++;
        });

        // Disconnected
        socket.on("disconnect", (reason) => {
          console.log("WebSocket disconnected:", reason);
          setStatus("disconnected");

          if (reason === "io server disconnect") {
            // Server disconnected, reconnect manually
            socket.connect();
          }

          toast.warning("Отключено от сервера", {
            description: "Попытка переподключения...",
          });
        });

        // Reconnect attempt
        socket.io.on("reconnect_attempt", (attempt) => {
          console.log(`Reconnect attempt ${attempt}`);
          setStatus("connecting");
        });

        // Reconnect failed
        socket.io.on("reconnect_failed", () => {
          console.error("Reconnection failed");
          setStatus("error");

          toast.error("Не удалось переподключиться", {
            description: "Проверьте подключение к серверу",
            action: {
              label: "Повторить",
              onClick: () => {
                reconnectAttemptsRef.current = 0;
                socket.connect();
              },
            },
          });
        });

        // Device updates
        socket.on("device:update", (data: DeviceUpdate) => {
          setDeviceUpdates((prev) => {
            const index = prev.findIndex((d) => d.id === data.id);
            if (index !== -1) {
              const updated = [...prev];
              updated[index] = data;
              return updated;
            }
            return [...prev, data];
          });
        });

        // Interface updates
        socket.on("interface:update", (data: InterfaceUpdate) => {
          setInterfaceUpdates((prev) => {
            const index = prev.findIndex((i) => i.id === data.id);
            if (index !== -1) {
              const updated = [...prev];
              updated[index] = data;
              return updated;
            }
            return [...prev, data];
          });
        });

        // Alerts
        socket.on("alert", (data: AlertEvent) => {
          setAlerts((prev) => [data, ...prev].slice(0, 50)); // Keep last 50 alerts

          // Show toast for critical alerts
          if (data.severity === "critical") {
            toast.error(`⚠️ ${data.device_name}`, {
              description: data.message,
            });
          } else if (data.severity === "warning") {
            toast.warning(`⚠️ ${data.device_name}`, {
              description: data.message,
            });
          } else {
            toast.info(`ℹ️ ${data.device_name}`, {
              description: data.message,
            });
          }
        });

      } catch (error) {
        console.error("Failed to initialize WebSocket:", error);
        setStatus("error");

        toast.error("Ошибка WebSocket", {
          description: "Не удалось инициализировать подключение",
        });
      }
    };

    connectWebSocket();

    // Cleanup
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [url, enabled]);

  const subscribe = (event: string, callback: (data: any) => void) => {
    if (socketRef.current) {
      socketRef.current.on(event, callback);
    }
  };

  const unsubscribe = (event: string) => {
    if (socketRef.current) {
      socketRef.current.off(event);
    }
  };

  const value: WebSocketContextType = {
    status,
    isConnected: status === "connected",
    deviceUpdates,
    interfaceUpdates,
    alerts,
    subscribe,
    unsubscribe,
  };

  return (
    <WebSocketContext.Provider value={value}>
      {children}
    </WebSocketContext.Provider>
  );
}

// Connection Status Indicator Component
export function WebSocketStatusIndicator() {
  const { status, isConnected } = useWebSocket();

  return (
    <div className="flex items-center gap-2">
      <div
        className={`h-2 w-2 rounded-full ${
          status === "connected"
            ? "bg-emerald-500 animate-pulse"
            : status === "connecting"
            ? "bg-amber-500 animate-pulse"
            : "bg-red-500"
        }`}
      />
      <span className="text-xs text-muted-foreground">
        {status === "connected"
          ? "Подключено"
          : status === "connecting"
          ? "Подключение..."
          : status === "error"
          ? "Ошибка"
          : "Отключено"}
      </span>
    </div>
  );
}