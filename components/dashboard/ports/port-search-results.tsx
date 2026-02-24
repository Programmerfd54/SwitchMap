"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Download, ExternalLink, Network } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export interface PortSearchResult {
  id: string;
  deviceId: string;
  deviceName: string;
  deviceIp: string;
  port: string;
  vlan: number;
  status: "Active" | "Inactive";
  speed: string;
  duplex: string;
  portLabel?: string;
  cdpLldp?: string;
  macAddress?: string;
  nicManufacturer?: string;
  ipAddress?: string;
  dnsName?: string;
}

interface PortSearchResultsProps {
  results: PortSearchResult[];
  isLoading?: boolean;
}

export function PortSearchResults({ results, isLoading }: PortSearchResultsProps) {
  const router = useRouter();

  const handleExport = () => {
    const csv = [
      [
        "Device",
        "Device IP",
        "Port",
        "VLAN",
        "Status",
        "Speed",
        "Duplex",
        "Port Label",
        "CDP/LLDP",
        "MAC Address",
        "NIC Manufacturer",
        "IP Address",
        "DNS Name",
      ].join(","),
      ...results.map((result) =>
        [
          result.deviceName,
          result.deviceIp,
          result.port,
          result.vlan,
          result.status,
          result.speed,
          result.duplex,
          result.portLabel || "",
          result.cdpLldp || "",
          result.macAddress || "",
          result.nicManufacturer || "",
          result.ipAddress || "",
          result.dnsName || "",
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `port-search-results-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();

    toast.success("Экспорт завершен", {
      description: "Результаты сохранены в CSV",
    });
  };

  const handleViewDevice = (deviceId: string) => {
    router.push(`/dashboard/devices/${deviceId}`);
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            <p className="text-sm text-muted-foreground">Поиск портов...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (results.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Результаты поиска</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Найдено портов: {results.length}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Устройство</TableHead>
                <TableHead>Порт</TableHead>
                <TableHead>VLAN</TableHead>
                <TableHead>Статус</TableHead>
                <TableHead>Speed</TableHead>
                <TableHead>Duplex</TableHead>
                <TableHead>Port Label</TableHead>
                <TableHead>CDP/LLDP</TableHead>
                <TableHead>MAC Address</TableHead>
                <TableHead>NIC Manufacturer</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>DNS Name</TableHead>
                <TableHead className="text-right">Действия</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((result) => (
                <TableRow
                  key={result.id}
                  className={
                    result.status === "Inactive"
                      ? "bg-muted/30"
                      : result.portLabel
                      ? "bg-emerald-50 dark:bg-emerald-950"
                      : ""
                  }
                >
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{result.deviceName}</div>
                      <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                        {result.deviceIp}
                      </code>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium font-mono text-sm">
                    {result.port}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{result.vlan}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        result.status === "Active" ? "default" : "secondary"
                      }
                    >
                      {result.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {result.speed}
                  </TableCell>
                  <TableCell className="text-sm">{result.duplex}</TableCell>
                  <TableCell className="text-sm max-w-[200px] truncate">
                    {result.portLabel || "-"}
                  </TableCell>
                  <TableCell className="text-sm max-w-[200px] truncate">
                    {result.cdpLldp || "-"}
                  </TableCell>
                  <TableCell>
                    {result.macAddress ? (
                      <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                        {result.macAddress}
                      </code>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell className="text-sm max-w-[150px] truncate">
                    {result.nicManufacturer || "-"}
                  </TableCell>
                  <TableCell>
                    {result.ipAddress ? (
                      <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                        {result.ipAddress}
                      </code>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell className="text-sm max-w-[150px] truncate">
                    {result.dnsName || "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewDevice(result.deviceId)}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}