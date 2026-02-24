"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Package,
  Network,
  Search,
  Plus,
  Database,
} from "lucide-react";
import { motion } from "framer-motion";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
  };
  icon?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  action,
  icon,
}: EmptyStateProps) {
  return (
    <div className="flex items-center justify-center min-h-[400px] p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center space-y-4 max-w-md"
      >
        <div className="flex justify-center">
          <div className="rounded-full bg-muted p-4">
            {icon || <Package className="h-8 w-8 text-muted-foreground" />}
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        {action && (
          <Button onClick={action.onClick}>
            {action.icon}
            {action.label}
          </Button>
        )}
      </motion.div>
    </div>
  );
}

// Specific empty states
export function NoDevicesFound({ onAddDevice }: { onAddDevice?: () => void }) {
  return (
    <EmptyState
      title="Устройства не найдены"
      description="Для начала добавьте первое сетевое устройство для мониторинга."
      action={
        onAddDevice
          ? {
              label: "Add Device",
              onClick: onAddDevice,
              icon: <Plus className="mr-2 h-4 w-4" />,
            }
          : undefined
      }
      icon={<Network className="h-8 w-8 text-muted-foreground" />}
    />
  );
}

export function NoSearchResults({ query, onClear }: { query: string; onClear?: () => void }) {
  return (
    <EmptyState
      title="Результаты не найдены"
      description={`Нет подходящих устройств "${query}". Попробуйте изменить параметры поиска..`}
      action={
        onClear
          ? {
              label: "Clear Search",
              onClick: onClear,
            }
          : undefined
      }
      icon={<Search className="h-8 w-8 text-muted-foreground" />}
    />
  );
}

export function NoDataAvailable() {
  return (
    <EmptyState
      title="Данные отсутствуют"
      description="В данный момент данные для отображения отсутствуют."
      icon={<Database className="h-8 w-8 text-muted-foreground" />}
    />
  );
}