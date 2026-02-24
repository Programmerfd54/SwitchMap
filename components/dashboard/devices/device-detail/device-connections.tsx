"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Network, ExternalLink, GitBranch } from "lucide-react";
import { TopologyDevice } from "@/components/dashboard/topology/types";
import Link from "next/link";

interface DeviceConnectionsProps {
  device: TopologyDevice;
}

// Mock LLDP/CDP data
interface Neighbor {
  local_port: string;
  protocol: "LLDP" | "CDP";
  neighbor_device: string;
  neighbor_port: string;
  neighbor_ip?: string;
  neighbor_mac?: string;
  neighbor_description?: string;
}

const mockNeighbors: Neighbor[] = [
  {
    local_port: "GigabitEthernet1/0/1",
    protocol: "LLDP",
    neighbor_device: "Edge-Router-01",
    neighbor_port: "GigabitEthernet0/0/0",
    neighbor_ip: "10.0.0.1",
    neighbor_mac: "00:1A:2B:3C:4D:03",
    neighbor_description: "Cisco ISR 4451",
  },
  {
    local_port: "GigabitEthernet1/0/48",
    protocol: "LLDP",
    neighbor_device: "Core-Switch-02",
    neighbor_port: "GigabitEthernet1/0/48",
    neighbor_ip: "192.168.1.2",
    neighbor_mac: "00:1A:2B:3C:4D:02",
    neighbor_description: "Cisco Catalyst 3850",
  },
  {
    local_port: "GigabitEthernet1/0/10",
    protocol: "LLDP",
    neighbor_device: "Firewall-01",
    neighbor_port: "port1",
    neighbor_ip: "192.168.100.1",
    neighbor_mac: "00:1A:2B:3C:4D:04",
    neighbor_description: "Fortigate 200E",
  },
];

export function DeviceConnections({ device }: DeviceConnectionsProps) {
  const lldpNeighbors = mockNeighbors.filter((n) => n.protocol === "LLDP");
  const cdpNeighbors = mockNeighbors.filter((n) => n.protocol === "CDP");

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Всего соседей
            </CardTitle>
            <Network className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockNeighbors.length}</div>
            <p className="text-xs text-muted-foreground">
              Обнаружено устройств
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              LLDP Neighbors
            </CardTitle>
            <GitBranch className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lldpNeighbors.length}</div>
            <p className="text-xs text-muted-foreground">
              LLDP протокол
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              CDP Neighbors
            </CardTitle>
            <GitBranch className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{cdpNeighbors.length}</div>
            <p className="text-xs text-muted-foreground">
              CDP протокол
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Neighbors Table */}
      <Card>
        <CardHeader>
          <CardTitle>Соседние устройства (LLDP/CDP)</CardTitle>
        </CardHeader>
        <CardContent>
          {mockNeighbors.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Network className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Соседние устройства не обнаружены</p>
              <p className="text-sm mt-2">
                Убедитесь что LLDP/CDP включен на устройстве
              </p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Local Port</TableHead>
                    <TableHead>Protocol</TableHead>
                    <TableHead>Neighbor Device</TableHead>
                    <TableHead>Neighbor Port</TableHead>
                    <TableHead>IP Address</TableHead>
                    <TableHead>MAC Address</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockNeighbors.map((neighbor, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium font-mono text-sm">
                        {neighbor.local_port}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            neighbor.protocol === "LLDP"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {neighbor.protocol}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        {neighbor.neighbor_device}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {neighbor.neighbor_port}
                      </TableCell>
                      <TableCell>
                        {neighbor.neighbor_ip ? (
                          <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                            {neighbor.neighbor_ip}
                          </code>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell>
                        {neighbor.neighbor_mac ? (
                          <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                            {neighbor.neighbor_mac}
                          </code>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell className="text-sm">
                        {neighbor.neighbor_description || "-"}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/devices/1`}>
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Topology Info */}
      <Card>
        <CardHeader>
          <CardTitle>Топологическая информация</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between">
            <span className="text-muted-foreground">
              Discovery Protocol:
            </span>
            <div className="flex gap-2">
              {lldpNeighbors.length > 0 && (
                <Badge variant="default">LLDP Enabled</Badge>
              )}
              {cdpNeighbors.length > 0 && (
                <Badge variant="secondary">CDP Enabled</Badge>
              )}
            </div>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">
              Direct Connections:
            </span>
            <span className="font-medium">{mockNeighbors.length}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">
              Network Layer:
            </span>
            <Badge variant="outline">Core / Distribution</Badge>
          </div>

          <div className="pt-4 border-t">
            <Button variant="outline" className="w-full" asChild>
              <Link href="/dashboard/topology">
                <Network className="h-4 w-4 mr-2" />
                Посмотреть на карте топологии
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}