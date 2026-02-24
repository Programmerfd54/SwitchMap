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
import { Network, Gauge, Activity, TrendingUp, Wifi, WifiOff } from "lucide-react";
import { SlidingNumber } from "@/components/animate-ui/primitives/texts/sliding-number";
import { InterfaceStats as StatsType } from "./types";

interface InterfaceStatsProps {
  stats: StatsType;
  onFilterByStatus?: (status: "all" | "up" | "down") => void;
  onFilterByUtilization?: (level: "high" | "medium" | "low") => void;
}

export function InterfaceStats({
  stats,
  onFilterByStatus,
  onFilterByUtilization,
}: InterfaceStatsProps) {
  const getUtilizationColor = (util: number) => {
    if (util >= 80) return "text-red-600 dark:text-red-400";
    if (util >= 50) return "text-orange-600 dark:text-orange-400";
    return "text-emerald-600 dark:text-emerald-400";
  };

  const getUtilizationLevel = (
    util: number
  ): "high" | "medium" | "low" | null => {
    if (util >= 80) return "high";
    if (util >= 50) return "medium";
    if (util > 0) return "low";
    return null;
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {/* Total */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0 }}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Card
                className={
                  onFilterByStatus
                    ? "cursor-pointer transition-all hover:shadow-lg hover:border-primary"
                    : ""
                }
                onClick={() => onFilterByStatus?.("all")}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Всего интерфейсов
                  </CardTitle>
                  <Network className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    <SlidingNumber number={stats.total} />
                  </div>
                  {onFilterByStatus && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Кликните для фильтра
                    </p>
                  )}
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Общее количество интерфейсов</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>

      {/* Up */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Card
                className={
                  onFilterByStatus
                    ? "cursor-pointer transition-all hover:shadow-lg hover:border-emerald-500"
                    : ""
                }
                onClick={() => onFilterByStatus?.("up")}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    Активных
                    {stats.up > 0 && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-emerald-50 dark:bg-emerald-950"
                      >
                        {Math.round((stats.up / stats.total) * 100)}%
                      </Badge>
                    )}
                  </CardTitle>
                  <Wifi className="h-4 w-4 text-emerald-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    <SlidingNumber number={stats.up} />
                  </div>
                  {onFilterByStatus && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Показать только активные
                    </p>
                  )}
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Интерфейсы в статусе UP</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>

      {/* Down */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Card
                className={
                  onFilterByStatus
                    ? "cursor-pointer transition-all hover:shadow-lg hover:border-red-500"
                    : ""
                }
                onClick={() => onFilterByStatus?.("down")}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    Неактивных
                    {stats.down > 0 && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-red-50 dark:bg-red-950"
                      >
                        {Math.round((stats.down / stats.total) * 100)}%
                      </Badge>
                    )}
                  </CardTitle>
                  <WifiOff className="h-4 w-4 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                    <SlidingNumber number={stats.down} />
                  </div>
                  {onFilterByStatus && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Показать только неактивные
                    </p>
                  )}
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Интерфейсы в статусе DOWN</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>

      {/* Avg Utilization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Card
                className={
                  onFilterByUtilization
                    ? "cursor-pointer transition-all hover:shadow-lg hover:border-primary"
                    : ""
                }
                onClick={() => {
                  const level = getUtilizationLevel(stats.avgUtilization);
                  if (level && onFilterByUtilization) {
                    onFilterByUtilization(level);
                  }
                }}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Средняя утилизация
                  </CardTitle>
                  <Gauge className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div
                      className={`text-2xl font-bold ${getUtilizationColor(
                        stats.avgUtilization
                      )}`}
                    >
                      <SlidingNumber number={stats.avgUtilization} />%
                    </div>
                    <Progress value={stats.avgUtilization} className="h-2" />
                    {onFilterByUtilization && (
                      <p className="text-xs text-muted-foreground">
                        {stats.avgUtilization >= 80 && "Фильтр: высокая"}
                        {stats.avgUtilization >= 50 &&
                          stats.avgUtilization < 80 &&
                          "Фильтр: средняя"}
                        {stats.avgUtilization < 50 && "Фильтр: низкая"}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <div className="space-y-1">
                <p>Средняя загрузка всех интерфейсов</p>
                <p className="text-xs text-muted-foreground">
                  Кликните для фильтрации по уровню
                </p>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>

      {/* Total Traffic */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    Общий трафик
                    <TrendingUp className="h-3 w-3 text-emerald-600" />
                  </CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {stats.totalTraffic}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    За последние 24 часа
                  </p>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <div className="space-y-1">
                <p>Суммарный трафик всех интерфейсов</p>
                <p className="text-xs text-muted-foreground">RX + TX</p>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>
    </div>
  );
}