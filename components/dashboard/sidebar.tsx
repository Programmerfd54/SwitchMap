"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Network, Search, Database, Cable } from "lucide-react";

const navigationItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Устройства",
    href: "/dashboard/devices",
    icon: Network,
  },
  {
    title: "Интерфейсы",
    href: "/dashboard/interfaces",
    icon: Cable,
  },
  {
    title: "Поиск",
    href: "/dashboard/ports/search",
    icon: Search,
  },
  {
    title: "VLAN",
    href: "/dashboard/vlans",
    icon: Database,
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-64 border-r bg-card flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="rounded-lg bg-primary p-1.5">
            <Network className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg">SwitchMap</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigationItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.title}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t">
        <div className="text-xs text-muted-foreground">
          <p className="font-medium">Network Management</p>
          <p>Version 1.0.0</p>
        </div>
      </div>
    </aside>
  );
}
