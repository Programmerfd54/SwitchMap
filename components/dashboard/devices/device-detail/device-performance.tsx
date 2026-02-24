"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Activity, HardDrive, Thermometer, Clock } from "lucide-react";
import { TopologyDevice } from "@/components/dashboard/topology/types";

interface DevicePerformanceProps {
  device: TopologyDevice;
}

// Generate time-series data
const generateTimeSeriesData = (history?: number[]) => {
  const now = new Date();
  if (history && history.length > 0) {
    return history.map((value, index) => ({
      time: new Date(now.getTime() - (history.length - index) * 3600000)
        .toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      value,
    }));
  }

  // Generate mock data if no history
  return Array.from({ length: 24 }, (_, i) => ({
    time: new Date(now.getTime() - (23 - i) * 3600000).toLocaleTimeString(
      "ru-RU",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    ),
    value: 30 + Math.random() * 40,
  }));
};

export function DevicePerformance({ device }: DevicePerformanceProps) {
  const cpuData = generateTimeSeriesData(device.cpu_history);
  const memoryData = generateTimeSeriesData(device.memory_history);

  // Generate temperature data
  const tempData = Array.from({ length: 24 }, (_, i) => {
    const now = new Date();
    return {
      time: new Date(now.getTime() - (23 - i) * 3600000).toLocaleTimeString(
        "ru-RU",
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      ),
      value: 35 + Math.random() * 20,
    };
  });

  return (
    <div className="space-y-6">
      {/* Current Metrics */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* CPU */}
        {device.cpu_usage !== undefined && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Activity className="h-4 w-4" />
                CPU Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">
                {device.cpu_usage}%
              </div>
              <Progress
                value={device.cpu_usage}
                indicatorClassName={
                  device.cpu_usage > 80
                    ? "bg-red-500"
                    : device.cpu_usage > 60
                    ? "bg-yellow-500"
                    : "bg-emerald-500"
                }
              />
              <div className="mt-2 flex items-center gap-2">
                <Badge
                  variant={
                    device.cpu_usage > 80
                      ? "destructive"
                      : device.cpu_usage > 60
                      ? "secondary"
                      : "default"
                  }
                >
                  {device.cpu_usage > 80
                    ? "Критичный"
                    : device.cpu_usage > 60
                    ? "Повышенный"
                    : "Нормальный"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Memory */}
        {device.memory_usage !== undefined && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <HardDrive className="h-4 w-4" />
                Memory Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">
                {device.memory_usage}%
              </div>
              <Progress
                value={device.memory_usage}
                indicatorClassName={
                  device.memory_usage > 80
                    ? "bg-red-500"
                    : device.memory_usage > 60
                    ? "bg-yellow-500"
                    : "bg-emerald-500"
                }
              />
              <div className="mt-2 flex items-center gap-2">
                <Badge
                  variant={
                    device.memory_usage > 80
                      ? "destructive"
                      : device.memory_usage > 60
                      ? "secondary"
                      : "default"
                  }
                >
                  {device.memory_usage > 80
                    ? "Критичный"
                    : device.memory_usage > 60
                    ? "Повышенный"
                    : "Нормальный"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Temperature */}
        {device.temperature !== undefined && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Thermometer className="h-4 w-4" />
                Temperature
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">
                {device.temperature}°C
              </div>
              <Progress
                value={(device.temperature / 100) * 100}
                indicatorClassName={
                  device.temperature > 70
                    ? "bg-red-500"
                    : device.temperature > 50
                    ? "bg-yellow-500"
                    : "bg-blue-500"
                }
              />
              <div className="mt-2 flex items-center gap-2">
                <Badge
                  variant={
                    device.temperature > 70
                      ? "destructive"
                      : device.temperature > 50
                      ? "secondary"
                      : "default"
                  }
                >
                  {device.temperature > 70
                    ? "Высокая"
                    : device.temperature > 50
                    ? "Нормальная"
                    : "Низкая"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-1">
        {/* CPU Chart */}
        {device.cpu_usage !== undefined && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                CPU Usage (последние 24 часа)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={cpuData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="time"
                    className="text-xs"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <YAxis
                    className="text-xs"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                    label={{
                      value: "%",
                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "6px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="value"
                    name="CPU %"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Memory Chart */}
        {device.memory_usage !== undefined && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="h-5 w-5" />
                Memory Usage (последние 24 часа)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={memoryData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="time"
                    className="text-xs"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <YAxis
                    className="text-xs"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                    label={{
                      value: "%",
                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "6px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="value"
                    name="Memory %"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Temperature Chart */}
        {device.temperature !== undefined && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Thermometer className="h-5 w-5" />
                Temperature (последние 24 часа)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={tempData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="time"
                    className="text-xs"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <YAxis
                    className="text-xs"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                    label={{
                      value: "°C",
                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "6px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="value"
                    name="Temperature °C"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Uptime Info */}
      {device.uptime && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Uptime Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Uptime:</span>
                <span className="font-medium">{device.uptime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Restart:</span>
                <span className="font-medium">
                  {new Date(
                    Date.now() -
                      parseInt(device.uptime.split("d")[0]) * 86400000
                  ).toLocaleDateString("ru-RU")}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}