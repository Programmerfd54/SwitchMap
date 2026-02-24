"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Network, Edit, Trash2, MoreVertical, ChevronRight } from "lucide-react";
import { VLAN } from "./vlan-dialog";

interface VLANCardProps {
  vlan: VLAN;
  onEdit: (vlan: VLAN) => void;
  onDelete: (vlan: VLAN) => void;
  onViewDetails?: (vlan: VLAN) => void;
}

export function VLANCard({ vlan, onEdit, onDelete, onViewDetails }: VLANCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="font-mono text-sm">
                VLAN {vlan.number}
              </Badge>
            </div>
            <CardTitle className="text-lg">{vlan.name}</CardTitle>
            {vlan.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {vlan.description}
              </p>
            )}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Действия</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {onViewDetails && (
                <DropdownMenuItem onClick={() => onViewDetails(vlan)}>
                  <ChevronRight className="mr-2 h-4 w-4" />
                  Подробнее
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={() => onEdit(vlan)}>
                <Edit className="mr-2 h-4 w-4" />
                Редактировать
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onDelete(vlan)}
                className="text-red-600"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Удалить
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Network className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Устройств:</span>
            <span className="font-medium">{vlan.deviceCount || 0}</span>
          </div>

          <div className="flex items-center gap-2">
            <Network className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Портов:</span>
            <span className="font-medium">{vlan.portCount || 0}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}