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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Network,
  Server,
  Cable,
  Layers,
  ExternalLink,
} from "lucide-react";
import { useRouter } from "next/navigation";

export type PortResult = Record<string, unknown>;

export type DeviceResult = {
  id: string | number;
  name?: string | null;
  ip_address?: string | null;
  type?: string | null;
  status?: string | null;
  vendor?: string | null;
  total_ports?: number | null;
  active_ports?: number | null;
};

export type InterfaceResult = {
  id: string | number;
  deviceId?: string | number | null;
  deviceName?: string;
  name?: string | null;
  description?: string | null;
  status?: string | null;
  vlan?: number | string | null;
};

export type VlanResult = {
  id: string | number;
  vlan_id?: number | string | null;
  name?: string | null;
  description?: string | null;
  device_count?: number | null;
};

export type UnifiedSearchResults = {
  ports: PortResult[];
  devices: DeviceResult[];
  interfaces: InterfaceResult[];
  vlans: VlanResult[];
};

interface UnifiedSearchResultsProps {
  results: UnifiedSearchResults;
  isLoading?: boolean;
}

export function UnifiedSearchResults({
  results,
  isLoading = false,
}: UnifiedSearchResultsProps) {
  const router = useRouter();
  const { ports, devices, interfaces, vlans } = results;

  const handleDeviceClick = (id: string | number) => {
    router.push(`/dashboard/devices/${id}`);
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            <p className="text-sm text-muted-foreground">Поиск...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const total =
    ports.length + devices.length + interfaces.length + vlans.length;
  if (total === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Результаты поиска</CardTitle>
        <p className="text-sm text-muted-foreground">
          Портов: {ports.length} · Устройств: {devices.length} · Интерфейсов:{" "}
          {interfaces.length} · VLAN: {vlans.length}
        </p>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all" className="gap-2">
              <Network className="h-4 w-4" />
              Все ({total})
            </TabsTrigger>
            <TabsTrigger value="ports" className="gap-2">
              <Cable className="h-4 w-4" />
              Порты ({ports.length})
            </TabsTrigger>
            <TabsTrigger value="devices" className="gap-2">
              <Server className="h-4 w-4" />
              Устройства ({devices.length})
            </TabsTrigger>
            <TabsTrigger value="interfaces" className="gap-2">
              <Cable className="h-4 w-4" />
              Интерфейсы ({interfaces.length})
            </TabsTrigger>
            <TabsTrigger value="vlans" className="gap-2">
              <Layers className="h-4 w-4" />
              VLAN ({vlans.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4 mt-4">
            {ports.length > 0 && (
              <Section title="Порты" count={ports.length} icon={<Cable className="h-4 w-4" />}>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Данные</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ports.slice(0, 20).map((p, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-mono text-sm">
                            {JSON.stringify(p)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {ports.length > 20 && (
                    <p className="p-2 text-xs text-muted-foreground">
                      и ещё {ports.length - 20}...
                    </p>
                  )}
                </div>
              </Section>
            )}
            {devices.length > 0 && (
              <Section title="Устройства" count={devices.length} icon={<Server className="h-4 w-4" />}>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Имя</TableHead>
                        <TableHead>IP</TableHead>
                        <TableHead>Тип</TableHead>
                        <TableHead>Порты</TableHead>
                        <TableHead className="w-[80px]" />
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {devices.map((d) => (
                        <TableRow key={String(d.id)}>
                          <TableCell className="font-medium">
                            {d.name ?? "-"}
                          </TableCell>
                          <TableCell>
                            <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                              {d.ip_address ?? "-"}
                            </code>
                          </TableCell>
                          <TableCell>{d.type ?? "-"}</TableCell>
                          <TableCell>
                            {d.active_ports != null && d.total_ports != null
                              ? `${d.active_ports}/${d.total_ports}`
                              : "-"}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeviceClick(d.id)}
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Section>
            )}
            {interfaces.length > 0 && (
              <Section title="Интерфейсы" count={interfaces.length} icon={<Cable className="h-4 w-4" />}>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Устройство</TableHead>
                        <TableHead>Интерфейс</TableHead>
                        <TableHead>Описание</TableHead>
                        <TableHead>VLAN</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {interfaces.map((i) => (
                        <TableRow key={String(i.id)}>
                          <TableCell>{i.deviceName ?? "-"}</TableCell>
                          <TableCell className="font-mono text-sm">
                            {i.name ?? "-"}
                          </TableCell>
                          <TableCell className="max-w-[200px] truncate">
                            {i.description ?? "-"}
                          </TableCell>
                          <TableCell>
                            {i.vlan != null ? (
                              <Badge variant="outline">{i.vlan}</Badge>
                            ) : (
                              "-"
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Section>
            )}
            {vlans.length > 0 && (
              <Section title="VLAN" count={vlans.length} icon={<Layers className="h-4 w-4" />}>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>VLAN ID</TableHead>
                        <TableHead>Имя</TableHead>
                        <TableHead>Описание</TableHead>
                        <TableHead>Устройств</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {vlans.map((v) => (
                        <TableRow key={String(v.id)}>
                          <TableCell>
                            <Badge variant="outline">
                              {v.vlan_id ?? v.id}
                            </Badge>
                          </TableCell>
                          <TableCell>{v.name ?? "-"}</TableCell>
                          <TableCell className="max-w-[200px] truncate">
                            {v.description ?? "-"}
                          </TableCell>
                          <TableCell>{v.device_count ?? "-"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Section>
            )}
          </TabsContent>

          <TabsContent value="ports" className="mt-4">
            {ports.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4">
                Нет результатов по портам
              </p>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Данные</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ports.map((p, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-mono text-sm">
                          {JSON.stringify(p)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="devices" className="mt-4">
            {devices.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4">
                Нет результатов по устройствам
              </p>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Имя</TableHead>
                      <TableHead>IP</TableHead>
                      <TableHead>Тип</TableHead>
                      <TableHead>Порты</TableHead>
                      <TableHead className="w-[80px]" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {devices.map((d) => (
                      <TableRow key={String(d.id)}>
                        <TableCell className="font-medium">
                          {d.name ?? "-"}
                        </TableCell>
                        <TableCell>
                          <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                            {d.ip_address ?? "-"}
                          </code>
                        </TableCell>
                        <TableCell>{d.type ?? "-"}</TableCell>
                        <TableCell>
                          {d.active_ports != null && d.total_ports != null
                            ? `${d.active_ports}/${d.total_ports}`
                            : "-"}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeviceClick(d.id)}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="interfaces" className="mt-4">
            {interfaces.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4">
                Нет результатов по интерфейсам
              </p>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Устройство</TableHead>
                      <TableHead>Интерфейс</TableHead>
                      <TableHead>Описание</TableHead>
                      <TableHead>VLAN</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {interfaces.map((i) => (
                      <TableRow key={String(i.id)}>
                        <TableCell>{i.deviceName ?? "-"}</TableCell>
                        <TableCell className="font-mono text-sm">
                          {i.name ?? "-"}
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {i.description ?? "-"}
                        </TableCell>
                        <TableCell>
                          {i.vlan != null ? (
                            <Badge variant="outline">{i.vlan}</Badge>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="vlans" className="mt-4">
            {vlans.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4">
                Нет результатов по VLAN
              </p>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>VLAN ID</TableHead>
                      <TableHead>Имя</TableHead>
                      <TableHead>Описание</TableHead>
                      <TableHead>Устройств</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {vlans.map((v) => (
                      <TableRow key={String(v.id)}>
                        <TableCell>
                          <Badge variant="outline">{v.vlan_id ?? v.id}</Badge>
                        </TableCell>
                        <TableCell>{v.name ?? "-"}</TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {v.description ?? "-"}
                        </TableCell>
                        <TableCell>{v.device_count ?? "-"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function Section({
  title,
  count,
  icon,
  children,
}: {
  title: string;
  count: number;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <h3 className="font-semibold">
          {title} ({count})
        </h3>
      </div>
      {children}
    </div>
  );
}
