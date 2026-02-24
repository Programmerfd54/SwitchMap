"use client";

import { TrendingDown, TrendingUp } from "lucide-react";
import { SlidingNumber } from "@/components/animate-ui/primitives/texts/sliding-number";

interface InterfaceTrafficProps {
  rxRate: number;
  txRate: number;
  className?: string;
}

export function InterfaceTraffic({
  rxRate,
  txRate,
  className = "",
}: InterfaceTrafficProps) {
  return (
    <div className={`space-y-1 text-sm font-mono ${className}`}>
      <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
        <TrendingDown className="h-3 w-3" />
        <SlidingNumber number={rxRate} /> Mbps
      </div>
      <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
        <TrendingUp className="h-3 w-3" />
        <SlidingNumber number={txRate} /> Mbps
      </div>
    </div>
  );
}