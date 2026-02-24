"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Info,
  Trash2,
  Check,
  Filter,
} from "lucide-react";
import { toast } from "sonner";
import { ErrorBoundary } from "@/components/errors/error-boundary";
import { useAlerts, Alert, AlertSeverity } from "@/lib/alert-provider";
import { useWebSocket } from "@/lib/websocket-provider";
import { formatDistanceToNow } from "date-fns";
import { ru } from "date-fns/locale";


import { NotificationList } from "@/components/animate-ui/components/community/notification-list";

export default function AlertsPage() {
  const {
    alerts,
    unacknowledgedCount,
    acknowledgeAlert,
    acknowledgeAll,
    clearAlert,
    clearAll,
  } = useAlerts();
  const { isConnected } = useWebSocket();

  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Filter alerts
  const filteredAlerts = useMemo(() => {
    let filtered = [...alerts];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (alert) =>
          alert.device_name.toLowerCase().includes(query) ||
          alert.message.toLowerCase().includes(query) ||
          alert.type.toLowerCase().includes(query)
      );
    }

    // Severity filter
    if (severityFilter !== "all") {
      filtered = filtered.filter((alert) => alert.severity === severityFilter);
    }

    // Status filter
    if (statusFilter === "unacknowledged") {
      filtered = filtered.filter((alert) => !alert.acknowledged);
    } else if (statusFilter === "acknowledged") {
      filtered = filtered.filter((alert) => alert.acknowledged);
    }

    return filtered;
  }, [alerts, searchQuery, severityFilter, statusFilter]);

  // Statistics
  const stats = {
    total: alerts.length,
    critical: alerts.filter((a) => a.severity === "critical").length,
    warning: alerts.filter((a) => a.severity === "warning").length,
    info: alerts.filter((a) => a.severity === "info").length,
    unacknowledged: unacknowledgedCount,
  };

  // Get severity color and icon
  const getSeverityBadge = (severity: AlertSeverity) => {
    switch (severity) {
      case "critical":
        return {
          badge: (
            <Badge className="bg-red-500 text-white dark:bg-red-600">
              <AlertCircle className="mr-1 h-3 w-3" />
              Критический
            </Badge>
          ),
          icon: <AlertCircle className="h-5 w-5 text-red-600" />,
          color: "text-red-600",
        };
      case "warning":
        return {
          badge: (
            <Badge className="bg-orange-500 text-white dark:bg-orange-600">
              <AlertTriangle className="mr-1 h-3 w-3" />
              Предупреждение
            </Badge>
          ),
          icon: <AlertTriangle className="h-5 w-5 text-orange-600" />,
          color: "text-orange-600",
        };
      case "info":
        return {
          badge: (
            <Badge className="bg-blue-500 text-white dark:bg-blue-600">
              <Info className="mr-1 h-3 w-3" />
              Информация
            </Badge>
          ),
          icon: <Info className="h-5 w-5 text-blue-600" />,
          color: "text-blue-600",
        };
    }
  };

  // Format timestamp
  const formatTimestamp = (timestamp: string) => {
    try {
      return formatDistanceToNow(new Date(timestamp), {
        addSuffix: true,
        locale: ru,
      });
    } catch {
      return timestamp;
    }
  };

  // Convert alerts to notification format for NotificationList
  const notifications = filteredAlerts.map((alert) => {
    const severityInfo = getSeverityBadge(alert.severity);

    return {
      id: alert.id,
      title: alert.device_name,
      description: alert.message,
      time: formatTimestamp(alert.timestamp),
      icon: severityInfo.icon,
      read: alert.acknowledged,
      severity: alert.severity,
      onAcknowledge: () => acknowledgeAlert(alert.id),
      onDelete: () => clearAlert(alert.id),
    };
  });

  return (
    <ErrorBoundary>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Алерты и уведомления
            </h1>
            <p className="text-muted-foreground">
              Мониторинг событий и предупреждений системы
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isConnected && (
              <Badge variant="outline" className="gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </Badge>
            )}
            {unacknowledgedCount > 0 && (
              <Button onClick={acknowledgeAll} variant="outline">
                <CheckCircle className="mr-2 h-4 w-4" />
                Подтвердить все
              </Button>
            )}
            {alerts.length > 0 && (
              <Button onClick={clearAll} variant="outline">
                <Trash2 className="mr-2 h-4 w-4" />
                Очистить все
              </Button>
            )}
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Всего алертов
                </CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.total}</div>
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
                  Критических
                </CardTitle>
                <AlertCircle className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {stats.critical}
                </div>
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
                  Предупреждений
                </CardTitle>
                <AlertTriangle className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {stats.warning}
                </div>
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
                  Информация
                </CardTitle>
                <Info className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {stats.info}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Не подтверждено
                </CardTitle>
                <Check className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.unacknowledged}</div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Поиск алертов..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Severity Filter */}
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Важность" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все</SelectItem>
              <SelectItem value="critical">Критические</SelectItem>
              <SelectItem value="warning">Предупреждения</SelectItem>
              <SelectItem value="info">Информация</SelectItem>
            </SelectContent>
          </Select>

          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все</SelectItem>
              <SelectItem value="unacknowledged">Не подтверждено</SelectItem>
              <SelectItem value="acknowledged">Подтверждено</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Notification List from animate-ui */}
        {filteredAlerts.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <CheckCircle className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Нет алертов</h3>
              <p className="text-sm text-muted-foreground">
                {searchQuery || severityFilter !== "all" || statusFilter !== "all"
                  ? "По вашим фильтрам ничего не найдено"
                  : "Все системы работают нормально"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>
                Алерты ({filteredAlerts.length})
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSeverityFilter("all");
                  setStatusFilter("all");
                }}
              >
                <Filter className="mr-2 h-4 w-4" />
                Сбросить фильтры
              </Button>
            </CardHeader>
            <CardContent>
              {/* Simple list fallback (NotificationList будет после установки) */}
              <div className="space-y-3">
                {filteredAlerts.map((alert, index) => {
                  const severityInfo = getSeverityBadge(alert.severity);
                  return (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      className={`flex items-start gap-3 p-4 rounded-lg border ${
                        alert.acknowledged ? "bg-muted/50" : "bg-card"
                      }`}
                    >
                      <div className="mt-0.5">{severityInfo.icon}</div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium">
                            {alert.device_name}
                          </p>
                          {severityInfo.badge}
                          {alert.acknowledged && (
                            <Badge variant="outline" className="text-xs">
                              <CheckCircle className="mr-1 h-3 w-3" />
                              Подтверждено
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {alert.message}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatTimestamp(alert.timestamp)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {!alert.acknowledged && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => acknowledgeAlert(alert.id)}
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => clearAlert(alert.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* После установки NotificationList раскомментируй:
              <NotificationList
                notifications={notifications}
                onAcknowledge={(id) => acknowledgeAlert(id)}
                onDelete={(id) => clearAlert(id)}
              />
              */}
            </CardContent>
          </Card>
        )}
      </div>
    </ErrorBoundary>
  );
}