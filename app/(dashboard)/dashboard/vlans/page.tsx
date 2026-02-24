"use client";

import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Search, RefreshCw, Network, Layers } from "lucide-react";
import { VLANDialog, VLAN } from "@/components/dashboard/vlans/vlan-dialog";
import { VLANCard } from "@/components/dashboard/vlans/vlan-stats";
import { toast } from "sonner";

function mapApiToVlan(v: { id: string; vlan_id: number; name: string | null; description?: string | null; device_count?: number }): VLAN {
  return {
    id: v.id,
    number: v.vlan_id,
    name: v.name ?? `VLAN ${v.vlan_id}`,
    description: v.description ?? undefined,
    deviceCount: v.device_count ?? 0,
    portCount: 0,
  };
}

export default function VLANsPage() {
  const [vlans, setVlans] = useState<VLAN[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingVLAN, setEditingVLAN] = useState<VLAN | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchVlans = async (showToast = false) => {
    try {
      setIsLoading(true);
      const url = searchQuery.trim()
        ? `/api/vlans?search=${encodeURIComponent(searchQuery.trim())}&limit=200`
        : "/api/vlans?limit=200";
      const res = await fetch(url);
      const data = await res.json();
      setVlans(Array.isArray(data) ? data.map(mapApiToVlan) : []);
      if (showToast) toast.success("Список обновлён");
    } catch {
      setVlans([]);
      toast.error("Ошибка загрузки VLAN");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVlans();
  }, [searchQuery]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalVLANs = vlans.length;
    const totalDevices = vlans.reduce((sum, vlan) => sum + (vlan.deviceCount || 0), 0);
    const totalPorts = vlans.reduce((sum, vlan) => sum + (vlan.portCount || 0), 0);
    const avgDevicesPerVLAN = totalVLANs > 0 ? Math.round(totalDevices / totalVLANs) : 0;

    return { totalVLANs, totalDevices, totalPorts, avgDevicesPerVLAN };
  }, [vlans]);

  const filteredVLANs = vlans;

  const handleRefresh = () => {
    fetchVlans(true);
  };

  const handleAddVLAN = () => {
    setEditingVLAN(null);
    setIsDialogOpen(true);
  };

  const handleEditVLAN = (vlan: VLAN) => {
    setEditingVLAN(vlan);
    setIsDialogOpen(true);
  };

  const handleDeleteVLAN = async (vlan: VLAN) => {
    const confirmed = window.confirm(
      `Удалить VLAN ${vlan.number} - ${vlan.name}?`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/vlans/${vlan.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Ошибка удаления");
      }
      setVlans((prev) => prev.filter((v) => v.id !== vlan.id));
      toast.success("VLAN удалён", {
        description: `${vlan.number} - ${vlan.name}`,
      });
    } catch (err) {
      toast.error("Не удалось удалить VLAN", {
        description: err instanceof Error ? err.message : "Попробуйте позже",
      });
    }
  };

  const handleDialogSuccess = () => {
    fetchVlans(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">VLANs</h1>
          <p className="text-muted-foreground">
            Управление виртуальными локальными сетями
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button onClick={handleAddVLAN}>
            <Plus className="h-4 w-4 mr-2" />
            Создать VLAN
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Всего VLAN</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalVLANs}</div>
            <p className="text-xs text-muted-foreground">Виртуальных сетей</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Устройств</CardTitle>
            <Network className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalDevices}</div>
            <p className="text-xs text-muted-foreground">
              В среднем {stats.avgDevicesPerVLAN} на VLAN
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Портов</CardTitle>
            <Network className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPorts}</div>
            <p className="text-xs text-muted-foreground">
              Всего настроенных портов
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Диапазон ID</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {vlans.length > 0
                ? `${Math.min(...vlans.map((v) => v.number))}-${Math.max(...vlans.map((v) => v.number))}`
                : "—"}
            </div>
            <p className="text-xs text-muted-foreground">VLAN ID диапазон</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Поиск VLAN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* VLANs Grid */}
      {isLoading ? (
        <Card>
          <CardContent className="py-12">
            <div className="flex flex-col items-center gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
              <p className="text-sm text-muted-foreground">Загрузка VLAN...</p>
            </div>
          </CardContent>
        </Card>
      ) : filteredVLANs.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-muted-foreground">
              {searchQuery ? (
                <>
                  <p className="text-lg font-medium">Ничего не найдено</p>
                  <p className="text-sm mt-2">
                    Попробуйте изменить критерии поиска
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => setSearchQuery("")}
                  >
                    Сбросить поиск
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-lg font-medium">Нет VLAN</p>
                  <p className="text-sm mt-2">Создайте первый VLAN</p>
                  <Button className="mt-4" onClick={handleAddVLAN}>
                    <Plus className="h-4 w-4 mr-2" />
                    Создать VLAN
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredVLANs.map((vlan) => (
              <VLANCard
                key={vlan.id}
                vlan={vlan}
                onEdit={handleEditVLAN}
                onDelete={handleDeleteVLAN}
              />
            ))}
          </div>

          {/* Results info */}
          <div className="text-sm text-muted-foreground">
            Показано {filteredVLANs.length} из {vlans.length} VLAN
          </div>
        </>
      )}

      {/* VLAN Dialog */}
      <VLANDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        vlan={editingVLAN}
        onSuccess={handleDialogSuccess}
      />
    </div>
  );
}