"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  AlertTriangle,
  RefreshCw,
  WifiOff,
  Database,
  ServerCrash,
  FileX,
} from "lucide-react";
import { motion } from "framer-motion";

interface ErrorStateProps {
  title: string;
  description: string;
  onRetry?: () => void;
  icon?: React.ReactNode;
}

export function ErrorState({
  title,
  description,
  onRetry,
  icon,
}: ErrorStateProps) {
  return (
    <div className="flex items-center justify-center min-h-[400px] p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center space-y-4 max-w-md"
      >
        <div className="flex justify-center">
          <div className="rounded-full bg-red-100 dark:bg-red-950 p-4">
            {icon || <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />}
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        {onRetry && (
          <Button onClick={onRetry} variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Попробуйте ещё раз
          </Button>
        )}
      </motion.div>
    </div>
  );
}

// Specific error states
export function NetworkError({ onRetry }: { onRetry?: () => void }) {
  return (
    <ErrorState
      title="Нет подключения к интернету"
      description="Не удаётся подключиться к серверу. Пожалуйста, проверьте подключение к интернету и попробуйте снова."
      onRetry={onRetry}
      icon={<WifiOff className="h-8 w-8 text-red-600 dark:text-red-400" />}
    />
  );
}

export function DatabaseError({ onRetry }: { onRetry?: () => void }) {
  return (
    <ErrorState
      title="Сбой подключения к базе данных"
      description="Не удалось подключиться к базе данных. Пожалуйста, свяжитесь с администратором или попробуйте позже."
      onRetry={onRetry}
      icon={<Database className="h-8 w-8 text-red-600 dark:text-red-400" />}
    />
  );
}

export function ServerError({ onRetry }: { onRetry?: () => void }) {
  return (
    <ErrorState
      title="Ошибка сервера"
      description="При обработке вашего запроса сервер выдал ошибку. Пожалуйста, попробуйте еще раз."
      onRetry={onRetry}
      icon={<ServerCrash className="h-8 w-8 text-red-600 dark:text-red-400" />}
    />
  );
}

export function NotFoundError({ message }: { message?: string }) {
  return (
    <ErrorState
      title="Данные не найдены"
      description={message || "В базе данных устройства не найдены. Попробуйте сначала добавить несколько устройств."}
      icon={<FileX className="h-8 w-8 text-amber-600 dark:text-amber-400" />}
    />
  );
}