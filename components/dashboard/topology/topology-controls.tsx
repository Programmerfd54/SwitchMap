"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  Network,
  GitBranch,
  Layers,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RefreshCw,
  Download,
  Eye,
  X,
  SlidersHorizontal,
  Boxes,
  LayoutGrid,
} from "lucide-react";
import { TopologyView } from "./types";
import { toast } from "sonner";

interface TopologyControlsProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  deviceTypeFilter: string;
  onDeviceTypeChange: (type: string) => void;
  statusFilter: string;
  onStatusChange: (status: string) => void;
  currentView: TopologyView;
  onViewChange: (view: TopologyView) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitView: () => void;
  onRefresh: () => void;
  onExport: (format: "png" | "svg" | "json") => void;
  onAutoLayout: () => void;
  deviceCount: number;
  connectionCount: number;
}

export function TopologyControls({
  searchQuery,
  onSearchChange,
  deviceTypeFilter,
  onDeviceTypeChange,
  statusFilter,
  onStatusChange,
  currentView,
  onViewChange,
  onZoomIn,
  onZoomOut,
  onFitView,
  onRefresh,
  onExport,
  onAutoLayout,
  deviceCount,
  connectionCount,
}: TopologyControlsProps) {
  const [showLabels, setShowLabels] = useState(true);
  const [showPorts, setShowPorts] = useState(true);
  const [showMetrics, setShowMetrics] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const activeFiltersCount =
    (deviceTypeFilter !== "all" ? 1 : 0) + (statusFilter !== "all" ? 1 : 0);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await onRefresh();
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleExport = (format: "png" | "svg" | "json") => {
    onExport(format);
    toast.success("Экспорт начат", {
      description: `Формат: ${format.toUpperCase()}`,
    });
  };

  const handleClearFilters = () => {
    onDeviceTypeChange("all");
    onStatusChange("all");
    onSearchChange("");
    toast.info("Фильтры сброшены");
  };

  return (
    <div className="flex items-center gap-3 p-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border rounded-lg">
      {/* Search */}
      <div className="relative w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Поиск устройства..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 pr-9"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <Select value={deviceTypeFilter} onValueChange={onDeviceTypeChange}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Тип" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все типы</SelectItem>
            <SelectItem value="switch">
              <div className="flex items-center gap-2">
                <Boxes className="h-4 w-4" />
                Switch
              </div>
            </SelectItem>
            <SelectItem value="router">
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4" />
                Router
              </div>
            </SelectItem>
            <SelectItem value="firewall">Firewall</SelectItem>
            <SelectItem value="server">Server</SelectItem>
            <SelectItem value="access-point">Access Point</SelectItem>
          </SelectContent>
        </Select>

        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Статус" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все статусы</SelectItem>
            <SelectItem value="online">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                Онлайн
              </div>
            </SelectItem>
            <SelectItem value="warning">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                Предупреждение
              </div>
            </SelectItem>
            <SelectItem value="offline">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                Офлайн
              </div>
            </SelectItem>
          </SelectContent>
        </Select>

        {activeFiltersCount > 0 && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearFilters}
                  className="gap-1.5 h-9"
                >
                  <X className="h-4 w-4" />
                  <Badge variant="secondary" className="h-5 px-1.5 min-w-[20px]">
                    {activeFiltersCount}
                  </Badge>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Сбросить фильтры</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>

      <Separator orientation="vertical" className="h-8" />

      {/* Device/Connection Count */}
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Boxes className="h-4 w-4" />
          <span className="font-medium text-foreground">{deviceCount}</span>
          <span>устройств</span>
        </div>
        <div className="flex items-center gap-1.5">
          <GitBranch className="h-4 w-4" />
          <span className="font-medium text-foreground">{connectionCount}</span>
          <span>соединений</span>
        </div>
      </div>

      <Separator orientation="vertical" className="h-8" />

      {/* View Mode Switcher */}
      <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={currentView === "physical" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onViewChange("physical")}
                className="gap-2"
              >
                <Network className="h-4 w-4" />
                <span className="hidden lg:inline">Физический</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Физическая топология</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={currentView === "logical" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onViewChange("logical")}
                className="gap-2"
              >
                <GitBranch className="h-4 w-4" />
                <span className="hidden lg:inline">Логический</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Логическая структура</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={currentView === "vlan" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onViewChange("vlan")}
                className="gap-2"
              >
                <Layers className="h-4 w-4" />
                <span className="hidden lg:inline">VLAN</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Топология VLAN</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <Separator orientation="vertical" className="h-8" />

      {/* Zoom Controls */}
      <div className="flex items-center gap-1">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={onZoomIn}>
                <ZoomIn className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Приблизить</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={onZoomOut}>
                <ZoomOut className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Отдалить</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={onFitView}>
                <Maximize2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Вписать в экран</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <Separator orientation="vertical" className="h-8" />

      {/* Layout & Refresh */}
      <div className="flex items-center gap-1">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={onAutoLayout}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Автоматическая раскладка</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                <RefreshCw
                  className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Обновить</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <Separator orientation="vertical" className="h-8" />

      {/* Display Options */}
      <DropdownMenu>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
            </TooltipTrigger>
            <TooltipContent>Настройки отображения</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Отображение</DropdownMenuLabel>
          <DropdownMenuSeparator />
          
          <DropdownMenuCheckboxItem
            checked={showLabels}
            onCheckedChange={setShowLabels}
          >
            <Eye className="mr-2 h-4 w-4" />
            Показывать названия
          </DropdownMenuCheckboxItem>

          <DropdownMenuCheckboxItem
            checked={showPorts}
            onCheckedChange={setShowPorts}
          >
            <Boxes className="mr-2 h-4 w-4" />
            Показывать порты
          </DropdownMenuCheckboxItem>

          <DropdownMenuCheckboxItem
            checked={showMetrics}
            onCheckedChange={setShowMetrics}
          >
            <GitBranch className="mr-2 h-4 w-4" />
            Показывать метрики
          </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Export */}
      <DropdownMenu>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
            </TooltipTrigger>
            <TooltipContent>Экспорт</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel>Экспорт топологии</DropdownMenuLabel>
          <DropdownMenuSeparator />
          
          <DropdownMenuItem onClick={() => handleExport("png")}>
            <Download className="mr-2 h-4 w-4" />
            Скачать PNG
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => handleExport("svg")}>
            <Download className="mr-2 h-4 w-4" />
            Скачать SVG
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem onClick={() => handleExport("json")}>
            <Download className="mr-2 h-4 w-4" />
            Экспорт JSON
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}