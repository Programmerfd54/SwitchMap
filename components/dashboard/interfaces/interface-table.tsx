"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Interface } from "./types";
import { InterfaceRow } from "./interface-row";

interface InterfaceTableProps {
  interfaces: Interface[];
  selectedInterfaces: number[];
  onSelectInterface: (id: number) => void;
  onSelectAll: () => void;
  onViewDetails: (iface: Interface) => void;
  onEnable: (iface: Interface) => void;
  onDisable: (iface: Interface) => void;
  onReset: (iface: Interface) => void;
  onDelete: (iface: Interface) => void;
}

export function InterfaceTable({
  interfaces,
  selectedInterfaces,
  onSelectInterface,
  onSelectAll,
  onViewDetails,
  onEnable,
  onDisable,
  onReset,
  onDelete,
}: InterfaceTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={
                    interfaces.length > 0 &&
                    selectedInterfaces.length === interfaces.length
                  }
                  onCheckedChange={onSelectAll}
                />
              </TableHead>
              <TableHead>Интерфейс</TableHead>
              <TableHead>Устройство</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Утилизация</TableHead>
              <TableHead>RX / TX</TableHead>
              <TableHead>Ошибки</TableHead>
              <TableHead>Trend</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {interfaces.map((iface, index) => (
              <InterfaceRow
                key={iface.id}
                iface={iface}
                isSelected={selectedInterfaces.includes(iface.id)}
                index={index}
                onSelect={onSelectInterface}
                onViewDetails={onViewDetails}
                onEnable={onEnable}
                onDisable={onDisable}
                onReset={onReset}
                onDelete={onDelete}
              />
            ))}
          </TableBody>
        </Table>
      </Card>
    </motion.div>
  );
}