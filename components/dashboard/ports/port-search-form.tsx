"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Search, X } from "lucide-react";

interface PortSearchFormProps {
  query: string;
  onQueryChange: (value: string) => void;
  onClear: () => void;
  isSearching?: boolean;
}

export function PortSearchForm({
  query,
  onQueryChange,
  onClear,
  isSearching,
}: PortSearchFormProps) {
  const hasQuery = query.trim().length > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Поиск портов</CardTitle>
        <CardDescription>
          Введите IP адрес, MAC адрес, DNS имя или описание порта
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="port-search">Поисковый запрос</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="port-search"
                type="text"
                placeholder="192.168.1.10, 00:11:22:33:44:55, host.example.com, Printer"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                className="pl-9"
                autoComplete="off"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasQuery && (
              <Button type="button" variant="outline" onClick={onClear}>
                <X className="h-4 w-4 mr-2" />
                Очистить
              </Button>
            )}

            {isSearching && (
              <span className="text-sm text-muted-foreground">
                Поиск...
              </span>
            )}
          </div>

          {!hasQuery && (
            <p className="text-sm text-muted-foreground">
              Поиск выполняется автоматически по мере ввода
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
