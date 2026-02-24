"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { toast } from "sonner";

export interface LogEntry {
  id: string;
  timestamp: string;
  severity: "error" | "warning" | "info" | "debug";
  device: string;
  eventType: string;
  message: string;
  user?: string;
  details?: Record<string, any>;
}

interface LogTableProps {
  logs: LogEntry[];
  currentPage: number;
  totalPages: number;
  totalLogs: number;
  onPageChange: (page: number) => void;
  onLogClick: (log: LogEntry) => void;
  onExport: () => void;
}

const severityConfig = {
  error: {
    color: "bg-red-500",
    textColor: "text-red-600",
    bgColor: "bg-red-50 dark:bg-red-950",
    label: "Error",
  },
  warning: {
    color: "bg-yellow-500",
    textColor: "text-yellow-600",
    bgColor: "bg-yellow-50 dark:bg-yellow-950",
    label: "Warning",
  },
  info: {
    color: "bg-blue-500",
    textColor: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950",
    label: "Info",
  },
  debug: {
    color: "bg-gray-500",
    textColor: "text-gray-600",
    bgColor: "bg-gray-50 dark:bg-gray-950",
    label: "Debug",
  },
};

export function LogTable({
  logs,
  currentPage,
  totalPages,
  totalLogs,
  onPageChange,
  onLogClick,
  onExport,
}: LogTableProps) {
  const startIndex = (currentPage - 1) * 50 + 1;
  const endIndex = Math.min(currentPage * 50, totalLogs);

  const handleExport = () => {
    const csv = [
      ["Timestamp", "Severity", "Device", "Event Type", "Message", "User"].join(","),
      ...logs.map((log) =>
        [
          log.timestamp,
          log.severity,
          log.device,
          log.eventType,
          `"${log.message.replace(/"/g, '""')}"`,
          log.user || "",
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `logs-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();

    toast.success("Экспорт завершен", {
      description: "Логи сохранены в CSV",
    });
  };

  if (logs.length === 0) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-muted-foreground">
            <p className="text-lg font-medium">Логи не найдены</p>
            <p className="text-sm mt-2">Попробуйте изменить фильтры</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Журнал событий</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Показаны записи {startIndex}-{endIndex} из {totalLogs.toLocaleString()}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">Время</TableHead>
                <TableHead className="w-[100px]">Уровень</TableHead>
                <TableHead className="w-[150px]">Устройство</TableHead>
                <TableHead className="w-[150px]">Тип события</TableHead>
                <TableHead>Сообщение</TableHead>
                <TableHead className="w-[120px]">Пользователь</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log) => {
                const config = severityConfig[log.severity];
                return (
                  <TableRow
                    key={log.id}
                    className={`cursor-pointer hover:bg-muted/50 ${config.bgColor}`}
                    onClick={() => onLogClick(log)}
                  >
                    <TableCell className="font-mono text-xs">
                      {new Date(log.timestamp).toLocaleString("ru-RU", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                      })}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={`${config.textColor} font-medium`}
                      >
                        <span className={`h-2 w-2 rounded-full ${config.color} inline-block mr-1.5`} />
                        {config.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{log.device}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{log.eventType}</Badge>
                    </TableCell>
                    <TableCell className="max-w-[400px] truncate">
                      {log.message}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {log.user || "-"}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-muted-foreground">
              Страница {currentPage} из {totalPages}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Назад
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Вперед
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}