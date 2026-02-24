"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Copy, ExternalLink } from "lucide-react";
import { LogEntry } from "./log-table";
import { toast } from "sonner";

interface LogDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  log: LogEntry | null;
}

const severityConfig = {
  error: {
    color: "bg-red-500",
    textColor: "text-red-600",
    label: "Error",
  },
  warning: {
    color: "bg-yellow-500",
    textColor: "text-yellow-600",
    label: "Warning",
  },
  info: {
    color: "bg-blue-500",
    textColor: "text-blue-600",
    label: "Info",
  },
  debug: {
    color: "bg-gray-500",
    textColor: "text-gray-600",
    label: "Debug",
  },
};

export function LogDetailDialog({ open, onOpenChange, log }: LogDetailDialogProps) {
  if (!log) return null;

  const config = severityConfig[log.severity];

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(log.message);
    toast.success("Скопировано", {
      description: "Сообщение скопировано в буфер обмена",
    });
  };

  const handleCopyAll = () => {
    const text = `
Timestamp: ${log.timestamp}
Severity: ${log.severity}
Device: ${log.device}
Event Type: ${log.eventType}
Message: ${log.message}
User: ${log.user || "N/A"}

${log.details ? `Details:\n${JSON.stringify(log.details, null, 2)}` : ""}
    `.trim();

    navigator.clipboard.writeText(text);
    toast.success("Скопировано", {
      description: "Полная информация скопирована",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Badge
              variant="secondary"
              className={`${config.textColor} font-medium`}
            >
              <span className={`h-2 w-2 rounded-full ${config.color} inline-block mr-1.5`} />
              {config.label}
            </Badge>
            <span>Детали события</span>
          </DialogTitle>
          <DialogDescription>
            Подробная информация о событии в журнале
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Basic Info */}
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Время</p>
              <p className="text-sm font-mono mt-1">
                {new Date(log.timestamp).toLocaleString("ru-RU", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                  timeZoneName: "short",
                })}
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Устройство
                </p>
                <p className="text-sm font-medium mt-1">{log.device}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Тип события
                </p>
                <Badge variant="outline" className="mt-1">
                  {log.eventType}
                </Badge>
              </div>

              {log.user && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Пользователь
                  </p>
                  <p className="text-sm font-medium mt-1">{log.user}</p>
                </div>
              )}

              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  ID события
                </p>
                <p className="text-sm font-mono mt-1">{log.id}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Message */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-muted-foreground">
                Сообщение
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyMessage}
              >
                <Copy className="h-4 w-4 mr-2" />
                Копировать
              </Button>
            </div>
            <div className="bg-muted p-3 rounded-md">
              <p className="text-sm whitespace-pre-wrap">{log.message}</p>
            </div>
          </div>

          {/* Details */}
          {log.details && Object.keys(log.details).length > 0 && (
            <>
              <Separator />
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-3">
                  Дополнительная информация
                </p>
                <div className="space-y-2">
                  {Object.entries(log.details).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-3 gap-2">
                      <p className="text-sm font-medium text-muted-foreground col-span-1">
                        {key}:
                      </p>
                      <p className="text-sm font-mono col-span-2">
                        {typeof value === "object"
                          ? JSON.stringify(value, null, 2)
                          : String(value)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          <Separator />

          {/* Actions */}
          <div className="flex items-center justify-between gap-2">
            <Button variant="outline" onClick={handleCopyAll}>
              <Copy className="h-4 w-4 mr-2" />
              Копировать всё
            </Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Закрыть
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}