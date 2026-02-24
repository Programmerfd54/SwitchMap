"use client";

import { useEffect, useRef, useState } from "react";
import { PortSearchForm } from "@/components/dashboard/ports/port-search-form";
import {
  UnifiedSearchResults,
  type UnifiedSearchResults as UnifiedSearchResultsType,
  type PortResult,
  type DeviceResult,
  type InterfaceResult,
  type VlanResult,
} from "@/components/dashboard/ports/unified-search-results";
import { Card, CardContent } from "@/components/ui/card";
import { Info } from "lucide-react";
import { toast } from "sonner";

export default function PortSearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<UnifiedSearchResultsType>({
    ports: [],
    devices: [],
    interfaces: [],
    vlans: [],
  });
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const lastNotFoundQuery = useRef<string | null>(null);

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed) {
      setResults({
        ports: [],
        devices: [],
        interfaces: [],
        vlans: [],
      });
      setHasSearched(false);
      setIsSearching(false);
      lastNotFoundQuery.current = null;
      return;
    }

    // Allow search starting from 1 character
    if (trimmed.length < 1) {
      setResults({
        ports: [],
        devices: [],
        interfaces: [],
        vlans: [],
      });
      setHasSearched(false);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(async () => {
      setIsSearching(true);
      setHasSearched(true);

      try {
        // Fetch data from all sources in parallel
        const [portsRes, devicesRes, interfacesRes, vlansRes] =
          await Promise.allSettled([
            fetch(
              `/api/ports/search?q=${encodeURIComponent(trimmed)}&limit=100`,
              {
                signal: controller.signal,
                headers: {
                  "Content-Type": "application/json",
                },
              }
            ),
            fetch(
              `/api/devices?search=${encodeURIComponent(trimmed)}&limit=50`,
              {
                signal: controller.signal,
                headers: {
                  "Content-Type": "application/json",
                },
              }
            ),
            fetch(
              `/api/interfaces?search=${encodeURIComponent(trimmed)}&limit=50`,
              {
                signal: controller.signal,
                headers: {
                  "Content-Type": "application/json",
                },
              }
            ),
            fetch(`/api/vlans?search=${encodeURIComponent(trimmed)}&limit=50`, {
              signal: controller.signal,
              headers: {
                "Content-Type": "application/json",
              },
            }),
          ]);

        const ports: PortResult[] = [];
        const devices: DeviceResult[] = [];
        const interfaces: InterfaceResult[] = [];
        const vlans: VlanResult[] = [];

        // Process ports
        if (portsRes.status === "fulfilled" && portsRes.value.ok) {
          const data = await portsRes.value.json();
          ports.push(...(Array.isArray(data) ? data : []));
        }

        // Process devices
        if (devicesRes.status === "fulfilled" && devicesRes.value.ok) {
          const data = await devicesRes.value.json();
          devices.push(
            ...(Array.isArray(data)
              ? data.map((d: any) => ({
                  id: d.id,
                  name: d.name,
                  ip_address: d.ip_address || d.ip,
                  type: d.type,
                  status: d.status,
                  vendor: d.vendor,
                  total_ports: d.total_ports,
                  active_ports: d.active_ports,
                }))
              : [])
          );
        }

        // Process interfaces
        if (interfacesRes.status === "fulfilled" && interfacesRes.value.ok) {
          const data = await interfacesRes.value.json();
          interfaces.push(
            ...(Array.isArray(data)
              ? data.map((i: any) => ({
                  id: i.id,
                  deviceId: i.deviceId || i.device_id,
                  deviceName: i.deviceName || "",
                  name: i.name,
                  description: i.description,
                  status: i.status || "unknown",
                  vlan: i.vlan,
                }))
              : [])
          );
        }

        // Process VLANs
        if (vlansRes.status === "fulfilled" && vlansRes.value.ok) {
          const data = await vlansRes.value.json();
          vlans.push(
            ...(Array.isArray(data)
              ? data.map((v: any) => ({
                  id: v.id,
                  vlan_id: v.vlan_id || v.vlan,
                  name: v.name,
                  description: v.description,
                  device_count: v.device_count,
                }))
              : [])
          );
        }

        const combinedResults = {
          ports,
          devices,
          interfaces,
          vlans,
        };

        setResults(combinedResults);

        const totalResults =
          ports.length + devices.length + interfaces.length + vlans.length;

        if (totalResults === 0 && lastNotFoundQuery.current !== trimmed) {
          toast.info("Ничего не найдено", {
            description: `По запросу "${trimmed}" результатов не найдено`,
          });
          lastNotFoundQuery.current = trimmed;
        }

        if (totalResults > 0) {
          lastNotFoundQuery.current = null;
          toast.success(`Найдено ${totalResults} результатов`, {
            description: `Портов: ${ports.length}, Устройств: ${devices.length}, Интерфейсов: ${interfaces.length}, VLAN: ${vlans.length}`,
          });
        }
      } catch (error: any) {
        if (error?.name === "AbortError") return;
        console.error("Search error:", error);
        toast.error("Ошибка поиска", {
          description: error?.message || "Не удалось получить данные",
        });
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [query]);

  const handleClear = () => {
    setQuery("");
    setResults({
      ports: [],
      devices: [],
      interfaces: [],
      vlans: [],
    });
    setHasSearched(false);
  };

  const totalResults =
    results.ports.length +
    results.devices.length +
    results.interfaces.length +
    results.vlans.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Поиск в сети</h1>
        <p className="text-muted-foreground">
          Найдите порты, устройства, интерфейсы и VLAN по любым критериям
        </p>
      </div>

      {/* Info Card */}
      <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-900">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                Комплексный поиск по сети
              </p>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Введите IP адрес, имя устройства, номер порта, VLAN ID или любой
                другой критерий. Поиск выполняется в реальном времени по портам,
                устройствам, интерфейсам и VLAN.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Form */}
      <PortSearchForm
        query={query}
        onQueryChange={setQuery}
        onClear={handleClear}
        isSearching={isSearching}
      />

      {/* Search Results */}
      {isSearching && (
        <UnifiedSearchResults results={results} isLoading={true} />
      )}

      {!isSearching && totalResults > 0 && (
        <UnifiedSearchResults results={results} />
      )}

      {/* No Results */}
      {!isSearching && hasSearched && totalResults === 0 && (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-muted-foreground">
              <p className="text-lg font-medium">Ничего не найдено</p>
              <p className="text-sm mt-2">Попробуйте изменить запрос</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
