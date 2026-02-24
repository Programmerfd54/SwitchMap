"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";

interface InterfaceFiltersProps {
  searchQuery: string;
  statusFilter: string;
  deviceFilter: string;
  utilizationFilter: string;
  devices: string[];
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onDeviceChange: (value: string) => void;
  onUtilizationChange: (value: string) => void;
}

export function InterfaceFilters({
  searchQuery,
  statusFilter,
  deviceFilter,
  utilizationFilter,
  devices,
  onSearchChange,
  onStatusChange,
  onDeviceChange,
  onUtilizationChange,
}: InterfaceFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Поиск интерфейсов..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Status Filter */}
      <Select value={statusFilter} onValueChange={onStatusChange}>
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="Статус" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Все статусы</SelectItem>
          <SelectItem value="up">Активные</SelectItem>
          <SelectItem value="down">Неактивные</SelectItem>
          <SelectItem value="admin-down">Отключенные</SelectItem>
        </SelectContent>
      </Select>

      {/* Utilization Filter */}
      <Select value={utilizationFilter} onValueChange={onUtilizationChange}>
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="Утилизация" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Любая</SelectItem>
          <SelectItem value="high">Высокая (&gt;80%)</SelectItem>
          <SelectItem value="medium">Средняя (50-80%)</SelectItem>
          <SelectItem value="low">Низкая (&lt;50%)</SelectItem>
        </SelectContent>
      </Select>

      {/* Device Filter */}
      <Select value={deviceFilter} onValueChange={onDeviceChange}>
        <SelectTrigger className="w-full sm:w-[200px]">
          <SelectValue placeholder="Устройство" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Все устройства</SelectItem>
          {devices.map((device) => (
            <SelectItem key={device} value={device}>
              {device}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}