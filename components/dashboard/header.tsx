"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/themes/theme-toggle";
import { WebSocketStatusIndicator } from "@/lib/websocket-provider";
import { useAlerts } from "@/lib/alert-provider";
import {
  Search,
  Bell,
  Menu,
  User,
  Settings,
  LogOut,
  Shield,
  AlertCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function DashboardHeader() {
  const router = useRouter();
  const { unacknowledgedCount, alerts } = useAlerts();
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    toast.success("Вы вышли из системы");
    setTimeout(() => {
      router.push("/login");
    }, 500);
  };

  const handleViewAlerts = () => {
    router.push("/dashboard/alerts");
  };

  // Get latest unacknowledged alerts
  const latestAlerts = alerts.filter((a) => !a.acknowledged).slice(0, 5);

  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-6">
      {/* Left: Mobile Menu + Search */}
      <div className="flex items-center gap-4 flex-1">
        {/* Mobile Menu Button */}
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>

        {/* Search */}
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Поиск устройств, IP, MAC..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Right: WebSocket Status + Theme + Notifications + User Menu */}
      <div className="flex items-center gap-2">
        {/* WebSocket Status Indicator */}
        <div className="hidden sm:block mr-2">
          <WebSocketStatusIndicator />
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications/Alerts */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {/* Alert Badge */}
              {unacknowledgedCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                  {unacknowledgedCount > 9 ? "9+" : unacknowledgedCount}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Уведомления</span>
              {unacknowledgedCount > 0 && (
                <Badge variant="destructive">{unacknowledgedCount}</Badge>
              )}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />

            {latestAlerts.length === 0 ? (
              <div className="py-6 text-center text-sm text-muted-foreground">
                Нет новых уведомлений
              </div>
            ) : (
              <>
                {latestAlerts.map((alert) => (
                  <DropdownMenuItem
                    key={alert.id}
                    className="flex items-start gap-2 py-3 cursor-pointer"
                    onClick={handleViewAlerts}
                  >
                    <AlertCircle
                      className={`h-4 w-4 mt-0.5 ${
                        alert.severity === "critical"
                          ? "text-red-600"
                          : alert.severity === "warning"
                          ? "text-orange-600"
                          : "text-blue-600"
                      }`}
                    />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{alert.device_name}</p>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {alert.message}
                      </p>
                    </div>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleViewAlerts}
                  className="justify-center text-primary"
                >
                  Посмотреть все
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium">Администратор</p>
                <p className="text-xs text-muted-foreground">
                  admin@switchmap.local
                </p>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Мой аккаунт</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              Профиль
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              Настройки
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Shield className="mr-2 h-4 w-4" />
              Безопасность
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="text-red-600">
              <LogOut className="mr-2 h-4 w-4" />
              Выйти
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}