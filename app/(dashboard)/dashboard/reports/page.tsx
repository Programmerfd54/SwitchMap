"use client";

import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Power } from "lucide-react";
import { ReportStats } from "@/components/dashboard/reports/report-stats";
import { LogFiltersComponent, LogFilters } from "@/components/dashboard/reports/log-filters";
import { LogTable, LogEntry } from "@/components/dashboard/reports/log-table";
import { LogDetailDialog } from "@/components/dashboard/reports/log-detail-dialog";
import { ReportTimeline } from "@/components/dashboard/reports/report-timeline";
import { toast } from "sonner";

// Generate mock log data
const generateMockLogs = (count: number): LogEntry[] => {
  const devices = [
    "Core-Switch-01",
    "Core-Switch-02",
    "Edge-Router-01",
    "Firewall-01",
    "Access-SW-Floor1",
    "Access-SW-Floor2",
  ];
  
  const eventTypes = [
    "Login",
    "Logout",
    "Config Change",
    "Port Up",
    "Port Down",
    "VLAN Created",
    "VLAN Modified",
    "Device Reboot",
    "Connection Lost",
    "Connection Restored",
    "Authentication Failed",
    "Firmware Update",
  ];

  const users = ["admin", "network_admin", "john.doe", "jane.smith", "system"];

  const severities: ("error" | "warning" | "info" | "debug")[] = [
    "error",
    "warning",
    "info",
    "debug",
  ];

  const messages = {
    error: [
      "Failed to connect to device",
      "Authentication failed for user",
      "Port Fa1/0/24 went down unexpectedly",
      "Configuration backup failed",
      "SNMP timeout",
      "Device unreachable",
      "Critical: Memory usage at 95%",
      "Link down on interface Gi0/0/1",
    ],
    warning: [
      "High CPU usage detected (85%)",
      "Port flapping detected on Fa1/0/15",
      "Certificate expiring in 7 days",
      "Unusual traffic pattern detected",
      "Login attempt from unknown IP",
      "Configuration drift detected",
      "Temperature threshold exceeded",
    ],
    info: [
      "User logged in successfully",
      "Configuration saved",
      "Port Fa1/0/12 state changed to up",
      "VLAN 10 created",
      "Device backup completed",
      "Firmware updated to version 15.2",
      "SNMP query successful",
      "Link up on interface Gi0/0/2",
    ],
    debug: [
      "Polling device for statistics",
      "SNMP OID query: .1.3.6.1.2.1.1.1",
      "Checking device connectivity",
      "Processing topology data",
      "Updating device cache",
      "Running scheduled task",
    ],
  };

  const logs: LogEntry[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const severity = severities[Math.floor(Math.random() * severities.length)];
    const device = devices[Math.floor(Math.random() * devices.length)];
    const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
    const messageList = messages[severity];
    const message = messageList[Math.floor(Math.random() * messageList.length)];
    const user = Math.random() > 0.3 ? users[Math.floor(Math.random() * users.length)] : undefined;

    // Random timestamp within last 7 days
    const timestamp = new Date(now - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString();

    logs.push({
      id: `log-${i + 1}`,
      timestamp,
      severity,
      device,
      eventType,
      message,
      user,
      details: {
        ip_address: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        port: Math.random() > 0.5 ? `Fa1/0/${Math.floor(Math.random() * 48) + 1}` : undefined,
        vlan: Math.floor(Math.random() * 100) + 1,
        session_id: `sess-${Math.random().toString(36).substr(2, 9)}`,
      },
    });
  }

  // Sort by timestamp descending
  return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

const MOCK_LOGS = generateMockLogs(500);

// Generate timeline data
const generateTimelineData = (logs: LogEntry[]) => {
  const hourlyData = new Map<string, { errors: number; warnings: number; info: number }>();

  logs.forEach((log) => {
    const hour = new Date(log.timestamp).toLocaleString("ru-RU", {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
    });

    if (!hourlyData.has(hour)) {
      hourlyData.set(hour, { errors: 0, warnings: 0, info: 0 });
    }

    const data = hourlyData.get(hour)!;
    if (log.severity === "error") data.errors++;
    else if (log.severity === "warning") data.warnings++;
    else if (log.severity === "info") data.info++;
  });

  return Array.from(hourlyData.entries())
    .map(([time, data]) => ({ time, ...data }))
    .slice(0, 24)
    .reverse();
};

const LOGS_PER_PAGE = 50;

export default function ReportsPage() {
  const [allLogs] = useState<LogEntry[]>(MOCK_LOGS);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isRealTime, setIsRealTime] = useState(false);

  const [filters, setFilters] = useState<LogFilters>({
    search: "",
    timeRange: "all",
    device: "all",
    severity: "all",
    eventType: "all",
    user: "all",
  });

  // Extract unique values for filters
  const devices = useMemo(
    () => Array.from(new Set(allLogs.map((log) => log.device))),
    [allLogs]
  );
  const eventTypes = useMemo(
    () => Array.from(new Set(allLogs.map((log) => log.eventType))),
    [allLogs]
  );
  const users = useMemo(
    () => Array.from(new Set(allLogs.map((log) => log.user).filter(Boolean) as string[])),
    [allLogs]
  );

  // Filter logs
  const filteredLogs = useMemo(() => {
    let filtered = [...allLogs];

    // Search filter
    if (filters.search) {
      const query = filters.search.toLowerCase();
      filtered = filtered.filter(
        (log) =>
          log.message.toLowerCase().includes(query) ||
          log.device.toLowerCase().includes(query) ||
          log.eventType.toLowerCase().includes(query) ||
          log.user?.toLowerCase().includes(query)
      );
    }

    // Time range filter
    if (filters.timeRange !== "all") {
      const now = Date.now();
      let cutoff = 0;

      switch (filters.timeRange) {
        case "1h":
          cutoff = now - 60 * 60 * 1000;
          break;
        case "24h":
          cutoff = now - 24 * 60 * 60 * 1000;
          break;
        case "7d":
          cutoff = now - 7 * 24 * 60 * 60 * 1000;
          break;
        case "30d":
          cutoff = now - 30 * 24 * 60 * 60 * 1000;
          break;
      }

      filtered = filtered.filter(
        (log) => new Date(log.timestamp).getTime() >= cutoff
      );
    }

    // Device filter
    if (filters.device !== "all") {
      filtered = filtered.filter((log) => log.device === filters.device);
    }

    // Severity filter
    if (filters.severity !== "all") {
      filtered = filtered.filter((log) => log.severity === filters.severity);
    }

    // Event type filter
    if (filters.eventType !== "all") {
      filtered = filtered.filter((log) => log.eventType === filters.eventType);
    }

    // User filter
    if (filters.user !== "all") {
      filtered = filtered.filter((log) => log.user === filters.user);
    }

    return filtered;
  }, [allLogs, filters]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalEvents = filteredLogs.length;
    const errors = filteredLogs.filter((log) => log.severity === "error").length;
    const warnings = filteredLogs.filter((log) => log.severity === "warning").length;
    const info = filteredLogs.filter((log) => log.severity === "info").length;

    return { totalEvents, errors, warnings, info };
  }, [filteredLogs]);

  // Pagination
  const totalPages = Math.ceil(filteredLogs.length / LOGS_PER_PAGE);
  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * LOGS_PER_PAGE,
    currentPage * LOGS_PER_PAGE
  );

  // Timeline data
  const timelineData = useMemo(
    () => generateTimelineData(filteredLogs),
    [filteredLogs]
  );

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Real-time updates simulation
  useEffect(() => {
    if (!isRealTime) return;

    const interval = setInterval(() => {
      toast.info("Обновление логов", {
        description: "Получены новые события",
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [isRealTime]);

  // Handlers
  const handleFiltersChange = (newFilters: LogFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: "",
      timeRange: "all",
      device: "all",
      severity: "all",
      eventType: "all",
      user: "all",
    });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogClick = (log: LogEntry) => {
    setSelectedLog(log);
    setIsDetailDialogOpen(true);
  };

  const handleRefresh = () => {
    toast.info("Обновление логов...");
    setTimeout(() => {
      toast.success("Логи обновлены");
    }, 1000);
  };

  const handleToggleRealTime = () => {
    setIsRealTime(!isRealTime);
    toast.success(
      isRealTime ? "Real-time отключен" : "Real-time включен",
      {
        description: isRealTime
          ? "Автообновление остановлено"
          : "Автоматическое обновление каждые 10 секунд",
      }
    );
  };

  const handleExport = () => {
    // Handled in LogTable component
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Отчеты и логи</h1>
          <p className="text-muted-foreground">
            Журнал событий и мониторинг сети
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={isRealTime ? "default" : "outline"}
            size="icon"
            onClick={handleToggleRealTime}
            className={isRealTime ? "animate-pulse" : ""}
          >
            <Power className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Real-time indicator */}
      {isRealTime && (
        <div className="flex items-center gap-2 text-sm text-emerald-600">
          <Badge variant="default" className="bg-emerald-500">
            <span className="animate-pulse">●</span>
            <span className="ml-1.5">Real-time</span>
          </Badge>
          <span>Автоматическое обновление включено</span>
        </div>
      )}

      {/* Stats */}
      <ReportStats
        totalEvents={stats.totalEvents}
        errors={stats.errors}
        warnings={stats.warnings}
        info={stats.info}
      />

      {/* Timeline */}
      <ReportTimeline data={timelineData} />

      {/* Filters */}
      <LogFiltersComponent
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClear={handleClearFilters}
        devices={devices}
        eventTypes={eventTypes}
        users={users}
      />

      {/* Logs Table */}
      <LogTable
        logs={paginatedLogs}
        currentPage={currentPage}
        totalPages={totalPages}
        totalLogs={filteredLogs.length}
        onPageChange={handlePageChange}
        onLogClick={handleLogClick}
        onExport={handleExport}
      />

      {/* Log Detail Dialog */}
      <LogDetailDialog
        open={isDetailDialogOpen}
        onOpenChange={setIsDetailDialogOpen}
        log={selectedLog}
      />
    </div>
  );
}