"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Network,
  Activity,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  Server,
  Wifi,
  Database,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ErrorBoundary } from "@/components/errors/error-boundary";
import { CardLoadingSkeleton } from "@/components/errors/loading-states";
import { useWebSocket } from "@/lib/websocket-provider";
import { apiClient, showErrorToast, ApiError } from "@/lib/api-utils";

// Types
type Stats = {
  total: number;
  active: number;
  inactive: number;
  warning: number;
};

type TrafficData = {
  time: string;
  rx: number;
  tx: number;
};

type DeviceTypeData = {
  name: string;
  value: number;
  color: string;
};

type Event = {
  id: string;
  type: "success" | "warning" | "error" | "info";
  device: string;
  message: string;
  timestamp: string;
};

const COLORS = {
  primary: "#3b82f6",
  success: "#10b981",
  warning: "#f59e0b",
  error: "#ef4444",
  info: "#6366f1",
};

export default function DashboardPage() {
  const { isConnected, deviceUpdates, alerts } = useWebSocket();
  const [stats, setStats] = useState<Stats>({
    total: 0,
    active: 0,
    inactive: 0,
    warning: 0,
  });
  const [trafficData, setTrafficData] = useState<TrafficData[]>([]);
  const [deviceTypeData, setDeviceTypeData] = useState<DeviceTypeData[]>([]);
  const [recentEvents, setRecentEvents] = useState<Event[]>([]);
  const [cpuData, setCpuData] = useState<any[]>([]);
  const [memoryData, setMemoryData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch dashboard data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        // Fetch real data from API
        const [devicesData, eventsData] = await Promise.all([
          apiClient.get("/devices"),
          apiClient.get("/events?limit=10"),
        ]);

        // Calculate stats from devices
        const devices = devicesData as any[];
        const statsData = {
          total: devices.length,
          active: devices.filter((d) => d.status === "online").length,
          inactive: devices.filter((d) => d.status === "offline").length,
          warning: devices.filter((d) => d.status === "warning").length,
        };
        setStats(statsData);

        // Generate traffic data (24 hours with random variation)
        const trafficData: TrafficData[] = [];
        for (let i = 23; i >= 0; i--) {
          trafficData.push({
            time: `${i}:00`,
            rx: Math.random() * 100 + 40,
            tx: Math.random() * 100 + 20,
          });
        }
        setTrafficData(trafficData);

        // Calculate device type distribution
        const typeMap = new Map<string, number>();
        devices.forEach((d) => {
          typeMap.set(d.type, (typeMap.get(d.type) || 0) + 1);
        });

        const colors = [
          COLORS.primary,
          COLORS.success,
          COLORS.warning,
          COLORS.info,
        ];
        const deviceTypes = Array.from(typeMap.entries()).map(
          ([name, value], idx) => ({
            name: name.charAt(0).toUpperCase() + name.slice(1),
            value,
            color: colors[idx % colors.length],
          })
        );
        setDeviceTypeData(deviceTypes);

        // Set recent events from API
        const apiEvents = (eventsData as { events?: unknown[] })?.events || [];
        setRecentEvents(
          apiEvents.map((e: any) => ({
            id: e.id,
            type: e.type,
            device: e.deviceName,
            message: e.message,
            timestamp: e.timestamp,
          }))
        );

        // Generate CPU data
        const cpuData = [];
        for (let i = 23; i >= 0; i--) {
          cpuData.push({
            time: `${i}:00`,
            value: Math.random() * 40 + 20,
          });
        }
        setCpuData(cpuData);

        // Generate Memory data
        const memoryData = [];
        for (let i = 23; i >= 0; i--) {
          memoryData.push({
            time: `${i}:00`,
            value: Math.random() * 30 + 40,
          });
        }
        setMemoryData(memoryData);

        setIsLoading(false);
      } catch (err: any) {
        const apiError = err as ApiError;
        showErrorToast(apiError);
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Update stats from WebSocket
  useEffect(() => {
    if (deviceUpdates.length > 0) {
      // Recalculate stats based on updates
      const activeCount = deviceUpdates.filter(
        (d) => d.status === "active"
      ).length;
      const warningCount = deviceUpdates.filter(
        (d) => d.status === "warning"
      ).length;

      setStats((prev) => ({
        ...prev,
        active: activeCount || prev.active,
        warning: warningCount || prev.warning,
      }));
    }
  }, [deviceUpdates]);

  // Add new alerts to events
  useEffect(() => {
    if (alerts.length > 0) {
      const latestAlert = alerts[0];
      const newEvent: Event = {
        id: String(Date.now()),
        type:
          latestAlert.severity === "critical"
            ? "error"
            : latestAlert.severity === "warning"
            ? "warning"
            : "info",
        device: latestAlert.device_name,
        message: latestAlert.message,
        timestamp: "Только что",
      };

      setRecentEvents((prev) => [newEvent, ...prev].slice(0, 5));
    }
  }, [alerts]);

  const getEventIcon = (type: Event["type"]) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
      case "warning":
        return <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
      case "error":
        return <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />;
      default:
        return <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400" />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Панель управления</h1>
            <p className="text-muted-foreground">
              Обзор состояния сети и статистика
            </p>
          </div>
          {isConnected && (
            <Badge variant="outline" className="gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Live обновления
            </Badge>
          )}
        </div>

        {/* Statistics Cards */}
        {isLoading ? (
          <CardLoadingSkeleton count={4} />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Всего устройств
                  </CardTitle>
                  <Network className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.total}</div>
                  <p className="text-xs text-muted-foreground">
                    В сети
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Активных
                  </CardTitle>
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {stats.active}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {((stats.active / stats.total) * 100).toFixed(0)}% от общего числа
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Предупреждения
                  </CardTitle>
                  <AlertCircle className="h-4 w-4 text-amber-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                    {stats.warning}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Требуют внимания
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Использование сети
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {((stats.active / stats.total) * 100).toFixed(0)}%
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Среднее состояние сети
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}

        {/* Graphs */}
        <Tabs defaultValue="traffic" className="space-y-4">
          <TabsList>
            <TabsTrigger value="traffic">Трафик</TabsTrigger>
            <TabsTrigger value="resources">Ресурсы</TabsTrigger>
            <TabsTrigger value="distribution">Распределение</TabsTrigger>
          </TabsList>

          {/* Traffic Tab */}
          <TabsContent value="traffic" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Сетевой трафик (последние 12 часов)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={trafficData}>
                    <defs>
                      <linearGradient id="colorRx" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor={COLORS.primary}
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor={COLORS.primary}
                          stopOpacity={0}
                        />
                      </linearGradient>
                      <linearGradient id="colorTx" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor={COLORS.success}
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor={COLORS.success}
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis
                      dataKey="time"
                      stroke="currentColor"
                      className="text-xs"
                    />
                    <YAxis stroke="currentColor" className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="rx"
                      stroke={COLORS.primary}
                      fillOpacity={1}
                      fill="url(#colorRx)"
                      name="Входящий (Mbps)"
                    />
                    <Area
                      type="monotone"
                      dataKey="tx"
                      stroke={COLORS.success}
                      fillOpacity={1}
                      fill="url(#colorTx)"
                      name="Исходящий (Mbps)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Загрузка CPU (24 часа)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={cpuData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis
                        dataKey="time"
                        stroke="currentColor"
                        className="text-xs"
                      />
                      <YAxis stroke="currentColor" className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--background))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke={COLORS.warning}
                        strokeWidth={2}
                        dot={false}
                        name="CPU %"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Использование памяти (24 часа)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={memoryData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis
                        dataKey="time"
                        stroke="currentColor"
                        className="text-xs"
                      />
                      <YAxis stroke="currentColor" className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--background))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke={COLORS.info}
                        strokeWidth={2}
                        dot={false}
                        name="Память %"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Distribution Tab */}
          <TabsContent value="distribution" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Распределение по типам</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={deviceTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
                        }
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {deviceTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Распределение по активности</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={[
                        { name: "Online", traffic: stats.active },
                        { name: "Offline", traffic: stats.inactive },
                        { name: "Warning", traffic: stats.warning },
                      ]}
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis
                        dataKey="name"
                        stroke="currentColor"
                        className="text-xs"
                      />
                      <YAxis stroke="currentColor" className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--background))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar
                        dataKey="traffic"
                        fill={COLORS.primary}
                        radius={[8, 8, 0, 0]}
                        name="Устройства"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Recent Events & Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Recent Events */}
          <Card>
            <CardHeader>
              <CardTitle>Последние события</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0"
                  >
                    {getEventIcon(event.type)}
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{event.device}</p>
                      <p className="text-sm text-muted-foreground">
                        {event.message}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {event.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Последнее событие
                </CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold truncate">
                  {recentEvents.length > 0
                    ? recentEvents[0].device
                    : "Нет событий"}
                </div>
                <p className="text-xs text-muted-foreground truncate">
                  {recentEvents.length > 0
                    ? recentEvents[0].timestamp
                    : "Ожидание данных"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}