"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Server, Cable, Activity, TrendingUp, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { SlidingNumber } from "@/components/animate-ui/primitives/texts/sliding-number";
import { TopologyStats as StatsType } from "./types";

interface TopologyStatsProps {
  stats: StatsType;
}

export function TopologyStats({ stats }: TopologyStatsProps) {
  const getHealthColor = (health: number) => {
    if (health >= 90) return "text-emerald-600 dark:text-emerald-400";
    if (health >= 70) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  const getHealthStatus = (health: number) => {
    if (health >= 90) return "Отлично";
    if (health >= 70) return "Хорошо";
    if (health >= 50) return "Удовлетворительно";
    return "Критично";
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {/* Total Devices */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0 }}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Устройств в сети
                  </CardTitle>
                  <Server className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    <SlidingNumber number={stats.total_devices} />
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                      <span className="text-xs text-emerald-600">
                        {stats.online_devices}
                      </span>
                    </div>
                    {stats.warning_devices > 0 && (
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3 text-yellow-600" />
                        <span className="text-xs text-yellow-600">
                          {stats.warning_devices}
                        </span>
                      </div>
                    )}
                    {stats.offline_devices > 0 && (
                      <div className="flex items-center gap-1">
                        <XCircle className="h-3 w-3 text-red-600" />
                        <span className="text-xs text-red-600">
                          {stats.offline_devices}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <div className="space-y-1">
                <p>Онлайн: {stats.online_devices}</p>
                <p>Предупреждения: {stats.warning_devices}</p>
                <p>Офлайн: {stats.offline_devices}</p>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>

      {/* Total Connections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Соединений
                  </CardTitle>
                  <Cable className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    <SlidingNumber number={stats.total_connections} />
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                      <span className="text-xs text-emerald-600">
                        {stats.active_connections}
                      </span>
                    </div>
                    {stats.degraded_connections > 0 && (
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3 text-yellow-600" />
                        <span className="text-xs text-yellow-600">
                          {stats.degraded_connections}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <div className="space-y-1">
                <p>Активных: {stats.active_connections}</p>
                <p>Деградированных: {stats.degraded_connections}</p>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>

      {/* Network Health */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    Здоровье сети
                    <Badge
                      variant="outline"
                      className="text-xs"
                    >
                      {getHealthStatus(stats.network_health)}
                    </Badge>
                  </CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div
                      className={`text-2xl font-bold ${getHealthColor(
                        stats.network_health
                      )}`}
                    >
                      <SlidingNumber number={stats.network_health} />%
                    </div>
                    <Progress value={stats.network_health} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <div className="space-y-1">
                <p>Общее состояние сети</p>
                <p className="text-xs text-muted-foreground">
                  Учитывает статусы устройств и соединений
                </p>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>

      {/* Average Utilization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    Средняя загрузка
                    <TrendingUp className="h-3 w-3 text-emerald-600" />
                  </CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold">
                      <SlidingNumber number={stats.avg_utilization} />%
                    </div>
                    <Progress value={stats.avg_utilization} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <div className="space-y-1">
                <p>Средняя утилизация каналов</p>
                <p className="text-xs text-muted-foreground">
                  По всем активным соединениям
                </p>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>
    </div>
  );
}