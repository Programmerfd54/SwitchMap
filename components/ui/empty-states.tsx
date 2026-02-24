"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Network, Search, Database } from "lucide-react";

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="text-center space-y-4"
        >
          <div className="rounded-full bg-muted p-4 inline-block">
            {icon}
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              {description}
            </p>
          </div>
          {action && (
            <Button onClick={action.onClick}>{action.label}</Button>
          )}
        </motion.div>
      </CardContent>
    </Card>
  );
}

export function NoDevicesFound({ onAddDevice }: { onAddDevice: () => void }) {
  return (
    <EmptyState
      icon={<Network className="h-12 w-12 text-muted-foreground" />}
      title="Нет устройств"
      description="Добавьте первое сетевое устройство для начала мониторинга"
      action={{
        label: "Добавить устройство",
        onClick: onAddDevice,
      }}
    />
  );
}

export function NoSearchResults({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  return (
    <EmptyState
      icon={<Search className="h-12 w-12 text-muted-foreground" />}
      title="Ничего не найдено"
      description={`По запросу "${query}" ничего не найдено`}
      action={{
        label: "Очистить поиск",
        onClick: onClear,
      }}
    />
  );
}

export function NoDataAvailable() {
  return (
    <EmptyState
      icon={<Database className="h-12 w-12 text-muted-foreground" />}
      title="Нет данных"
      description="Данные пока недоступны"
    />
  );
}