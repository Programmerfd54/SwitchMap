"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, AlertTriangle, Info, XCircle } from "lucide-react";

interface ReportStatsProps {
  totalEvents: number;
  errors: number;
  warnings: number;
  info: number;
}

export function ReportStats({ totalEvents, errors, warnings, info }: ReportStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Всего событий</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalEvents.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">За выбранный период</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Ошибки</CardTitle>
          <XCircle className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-600">{errors.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            {totalEvents > 0 ? `${((errors / totalEvents) * 100).toFixed(1)}% от всех` : "0%"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Предупреждения</CardTitle>
          <AlertTriangle className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-yellow-600">{warnings.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            {totalEvents > 0 ? `${((warnings / totalEvents) * 100).toFixed(1)}% от всех` : "0%"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Информация</CardTitle>
          <Info className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-blue-600">{info.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            {totalEvents > 0 ? `${((info / totalEvents) * 100).toFixed(1)}% от всех` : "0%"}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}