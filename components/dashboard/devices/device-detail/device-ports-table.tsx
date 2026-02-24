"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, Download, Filter } from "lucide-react";
import { TopologyDevice } from "@/components/dashboard/topology/types";
import { apiClient } from "@/lib/api-utils";
import { toast } from "sonner";

// Mock port interface
interface DevicePort {
  port: string;
  vlan: number;
  state: "Active" | "Inactive";
  days_inactive: number;
  speed: string;
  duplex: string;
  port_label?: string;
  cdp_lldp?: string;
  mac_address?: string;
  nic_manufacturer?: string;
  ip_address?: string;
  dns_name?: string;
}

interface DevicePortsTableProps {
  device: TopologyDevice;
}

// Mock data generator
const generateMockPorts = (totalPorts: number): DevicePort[] => {
  const ports: DevicePort[] = [];
  const vlans = [60, 3, 10];
  const states: ("Active" | "Inactive")[] = ["Active", "Inactive"];
  const speeds = ["100M", "1000M", "10M", "auto"];
  const duplexes = ["full", "half", "auto"];

  for (let i = 1; i <= totalPorts; i++) {
    const isActive = Math.random() > 0.3;
    const portNum = `Fa1/0/${i}`;

    ports.push({
      port: portNum,
      vlan: vlans[Math.floor(Math.random() * vlans.length)],
      state: isActive ? "Active" : "Inactive",
      days_inactive: isActive ? 0 : Math.floor(Math.random() * 500),
      speed: speeds[Math.floor(Math.random() * speeds.length)],
      duplex: duplexes[Math.floor(Math.random() * duplexes.length)],
      port_label:
        isActive && Math.random() > 0.5
          ? ["Skolkova IP-Phone", "GXP2135", "SBS 220504100244"][
              Math.floor(Math.random() * 3)
            ]
          : undefined,
      cdp_lldp:
        isActive && Math.random() > 0.6
          ? "Cisco IP Phone SPA303"
          : undefined,
      mac_address:
        isActive && Math.random() > 0.4
          ? `${Math.random().toString(16).substr(2, 2)}:${Math.random()
              .toString(16)
              .substr(2, 2)}:${Math.random().toString(16).substr(2, 2)}:${Math.random()
              .toString(16)
              .substr(2, 2)}:${Math.random().toString(16).substr(2, 2)}:${Math.random()
              .toString(16)
              .substr(2, 2)}`
          : undefined,
      nic_manufacturer:
        isActive && Math.random() > 0.4
          ? ["Cisco Systems", "Grandstream Networks", "HP"][
              Math.floor(Math.random() * 3)
            ]
          : undefined,
      ip_address:
        isActive && Math.random() > 0.5
          ? `10.14.111.${Math.floor(Math.random() * 255)}`
          : undefined,
      dns_name: undefined,
    });
  }

  return ports;
};

export function DevicePortsTable({ device }: DevicePortsTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [stateFilter, setStateFilter] = useState<string>("all");
  const [vlanFilter, setVlanFilter] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [dbPorts, setDbPorts] = useState<DevicePort[]>([]);

  // Load ports from API
  useEffect(() => {
    const loadPorts = async () => {
      try {
        setIsLoading(true);
        const interfaces = await apiClient.get(`/interfaces?deviceId=${device.id}`);

        // Transform interfaces to port format
        const ports: DevicePort[] = (interfaces as any[]).map((iface: any) => ({
          port: iface.name || `Port-${iface.id}`,
          vlan: iface.vlan || 1,
          state: iface.status === "active" || iface.status === "up" ? "Active" : "Inactive",
          days_inactive: iface.status === "active" || iface.status === "up" ? 0 : Math.floor(Math.random() * 30),
          speed: iface.speed || "auto",
          duplex: "auto",
          port_label: iface.description || undefined,
          mac_address: iface.mac_address || undefined,
          ip_address: iface.ip_address || undefined,
          dns_name: iface.dns_name || undefined,
        }));

        setDbPorts(ports);
      } catch (error) {
        console.error("Error loading ports:", error);
        // Fall back to mock data if API fails
        setDbPorts(generateMockPorts(device.total_ports || 24));
      } finally {
        setIsLoading(false);
      }
    };

    loadPorts();
  }, [device.id, device.total_ports]);

  // Use real ports from API, or mock if empty
  const allPorts = useMemo(
    () => dbPorts.length > 0 ? dbPorts : generateMockPorts(device.total_ports || 24),
    [dbPorts, device.total_ports]
  );

  // Get unique VLANs
  const uniqueVlans = useMemo(
    () => Array.from(new Set(allPorts.map((p) => p.vlan))).sort((a, b) => a - b),
    [allPorts]
  );

  // Filter ports
  const filteredPorts = useMemo(() => {
    return allPorts.filter((port) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          port.port.toLowerCase().includes(query) ||
          port.port_label?.toLowerCase().includes(query) ||
          port.mac_address?.toLowerCase().includes(query) ||
          port.ip_address?.includes(query) ||
          port.dns_name?.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // State filter
      if (stateFilter !== "all" && port.state.toLowerCase() !== stateFilter) {
        return false;
      }

      // VLAN filter
      if (vlanFilter !== "all" && port.vlan.toString() !== vlanFilter) {
        return false;
      }

      return true;
    });
  }, [allPorts, searchQuery, stateFilter, vlanFilter]);

  // Stats
  const activePorts = allPorts.filter((p) => p.state === "Active").length;
  const inactivePorts = allPorts.filter((p) => p.state === "Inactive").length;

  const handleExport = () => {
    const csv = [
      [
        "Port",
        "VLAN",
        "State",
        "Days Inactive",
        "Speed",
        "Duplex",
        "Port Label",
        "CDP/LLDP",
        "MAC Address",
        "NIC Manufacturer",
        "IP Address",
        "DNS Name",
      ].join(","),
      ...filteredPorts.map((port) =>
        [
          port.port,
          port.vlan,
          port.state,
          port.days_inactive,
          port.speed,
          port.duplex,
          port.port_label || "",
          port.cdp_lldp || "",
          port.mac_address || "",
          port.nic_manufacturer || "",
          port.ip_address || "",
          port.dns_name || "",
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${device.name}_ports.csv`;
    a.click();
  };

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Всего портов:</span>
          <Badge variant="secondary">{allPorts.length}</Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Активных:</span>
          <Badge variant="default">{activePorts}</Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Неактивных:</span>
          <Badge variant="outline">{inactivePorts}</Badge>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Поиск по порту, MAC, IP..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={stateFilter} onValueChange={setStateFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Статус" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все статусы</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>

        <Select value={vlanFilter} onValueChange={setVlanFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="VLAN" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все VLAN</SelectItem>
            {uniqueVlans.map((vlan) => (
              <SelectItem key={vlan} value={vlan.toString()}>
                VLAN {vlan}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Port</TableHead>
              <TableHead className="w-[80px]">VLAN</TableHead>
              <TableHead className="w-[100px]">State</TableHead>
              <TableHead className="w-[120px]">Days Inactive</TableHead>
              <TableHead className="w-[80px]">Speed</TableHead>
              <TableHead className="w-[80px]">Duplex</TableHead>
              <TableHead className="min-w-[150px]">Port Label</TableHead>
              <TableHead className="min-w-[150px]">CDP/LLDP</TableHead>
              <TableHead className="min-w-[140px]">MAC Address</TableHead>
              <TableHead className="min-w-[150px]">
                NIC Manufacturer
              </TableHead>
              <TableHead className="min-w-[120px]">IP Address</TableHead>
              <TableHead className="min-w-[150px]">DNS Name</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPorts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={12} className="text-center py-8">
                  <div className="text-muted-foreground">
                    Порты не найдены
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredPorts.map((port) => (
                <TableRow
                  key={port.port}
                  className={
                    port.state === "Inactive"
                      ? "bg-muted/30"
                      : port.port_label
                      ? "bg-emerald-50 dark:bg-emerald-950"
                      : ""
                  }
                >
                  <TableCell className="font-medium font-mono text-sm">
                    {port.port}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{port.vlan}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        port.state === "Active" ? "default" : "secondary"
                      }
                    >
                      {port.state}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {port.days_inactive > 0 ? port.days_inactive : "-"}
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {port.speed}
                  </TableCell>
                  <TableCell className="text-sm">{port.duplex}</TableCell>
                  <TableCell className="text-sm">
                    {port.port_label || "-"}
                  </TableCell>
                  <TableCell className="text-sm">
                    {port.cdp_lldp || "-"}
                  </TableCell>
                  <TableCell>
                    {port.mac_address ? (
                      <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                        {port.mac_address}
                      </code>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell className="text-sm">
                    {port.nic_manufacturer || "-"}
                  </TableCell>
                  <TableCell>
                    {port.ip_address ? (
                      <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                        {port.ip_address}
                      </code>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell className="text-sm">
                    {port.dns_name || "-"}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Results count */}
      <div className="text-sm text-muted-foreground">
        Показано {filteredPorts.length} из {allPorts.length} портов
      </div>
    </div>
  );
}