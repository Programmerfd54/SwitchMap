"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface LogFilters {
  search: string;
  timeRange: string;
  device: string;
  severity: string;
  eventType: string;
  user: string;
}

interface LogFiltersComponentProps {
  filters: LogFilters;
  onFiltersChange: (filters: LogFilters) => void;
  onClear: () => void;
  devices?: string[];
  eventTypes?: string[];
  users?: string[];
}

export function LogFiltersComponent({
  filters,
  onFiltersChange,
  onClear,
  devices = [],
  eventTypes = [],
  users = [],
}: LogFiltersComponentProps) {
  const handleFilterChange = (key: keyof LogFilters, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    filters.search ||
    filters.timeRange !== "all" ||
    filters.device !== "all" ||
    filters.severity !== "all" ||
    filters.eventType !== "all" ||
    filters.user !== "all";

  const activeFiltersCount = [
    filters.search,
    filters.timeRange !== "all",
    filters.device !== "all",
    filters.severity !== "all",
    filters.eventType !== "all",
    filters.user !== "all",
  ].filter(Boolean).length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Фильтры и поиск</CardTitle>
          {hasActiveFilters && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{activeFiltersCount} активных</Badge>
              <Button variant="outline" size="sm" onClick={onClear}>
                <X className="h-4 w-4 mr-2" />
                Очистить
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search */}
        <div className="space-y-2">
          <Label htmlFor="search">Полнотекстовый поиск</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              type="text"
              placeholder="Поиск по сообщению, устройству, пользователю..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Filter Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Time Range */}
          <div className="space-y-2">
            <Label htmlFor="timeRange">
              <Calendar className="h-4 w-4 inline mr-1" />
              Период времени
            </Label>
            <Select
              value={filters.timeRange}
              onValueChange={(value) => handleFilterChange("timeRange", value)}
            >
              <SelectTrigger id="timeRange">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Всё время</SelectItem>
                <SelectItem value="1h">Последний час</SelectItem>
                <SelectItem value="24h">Сегодня</SelectItem>
                <SelectItem value="7d">Последние 7 дней</SelectItem>
                <SelectItem value="30d">Последние 30 дней</SelectItem>
                <SelectItem value="custom">Выбрать период</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Device */}
          <div className="space-y-2">
            <Label htmlFor="device">Устройство</Label>
            <Select
              value={filters.device}
              onValueChange={(value) => handleFilterChange("device", value)}
            >
              <SelectTrigger id="device">
                <SelectValue />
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

          {/* Severity */}
          <div className="space-y-2">
            <Label htmlFor="severity">Уровень</Label>
            <Select
              value={filters.severity}
              onValueChange={(value) => handleFilterChange("severity", value)}
            >
              <SelectTrigger id="severity">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все уровни</SelectItem>
                <SelectItem value="error">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    Error
                  </span>
                </SelectItem>
                <SelectItem value="warning">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-yellow-500" />
                    Warning
                  </span>
                </SelectItem>
                <SelectItem value="info">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    Info
                  </span>
                </SelectItem>
                <SelectItem value="debug">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-gray-500" />
                    Debug
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Event Type */}
          <div className="space-y-2">
            <Label htmlFor="eventType">Тип события</Label>
            <Select
              value={filters.eventType}
              onValueChange={(value) => handleFilterChange("eventType", value)}
            >
              <SelectTrigger id="eventType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все типы</SelectItem>
                {eventTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* User */}
          <div className="space-y-2">
            <Label htmlFor="user">Пользователь</Label>
            <Select
              value={filters.user}
              onValueChange={(value) => handleFilterChange("user", value)}
            >
              <SelectTrigger id="user">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все пользователи</SelectItem>
                {users.map((user) => (
                  <SelectItem key={user} value={user}>
                    {user}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}