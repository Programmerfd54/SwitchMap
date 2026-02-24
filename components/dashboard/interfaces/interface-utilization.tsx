"use client";

import { Progress } from "@/components/ui/progress";
import { Zap } from "lucide-react";
import { SlidingNumber } from "@/components/animate-ui/primitives/texts/sliding-number";

interface InterfaceUtilizationProps {
  utilization: number;
  className?: string;
}

export function InterfaceUtilization({
  utilization,
  className = "",
}: InterfaceUtilizationProps) {
  const getUtilizationColor = (util: number) => {
    if (util >= 80) return "text-red-600 dark:text-red-400";
    if (util >= 50) return "text-orange-600 dark:text-orange-400";
    return "text-emerald-600 dark:text-emerald-400";
  };

  return (
    <div className={`space-y-2 min-w-[120px] ${className}`}>
      <div className="flex items-center justify-between">
        <span className={`text-sm font-mono ${getUtilizationColor(utilization)}`}>
          <SlidingNumber number={utilization} />%
        </span>
        <Zap
          className={`h-3 w-3 ${
            utilization >= 80
              ? "text-red-600 animate-pulse"
              : "text-muted-foreground"
          }`}
        />
      </div>
      <Progress value={utilization} className="h-1.5" />
    </div>
  );
}