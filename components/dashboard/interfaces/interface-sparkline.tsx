"use client";

interface InterfaceSparklineProps {
  history: number[];
  isActive: boolean;
  className?: string;
}

export function InterfaceSparkline({
  history,
  isActive,
  className = "",
}: InterfaceSparklineProps) {
  if (!history || history.length === 0) {
    return null;
  }

  const points = history
    .map((val, i) => {
      const x = (i / (history.length - 1)) * 80;
      const y = 32 - (val / 100) * 32;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className={`w-20 h-8 ${className}`}>
      <svg width="80" height="32" className="overflow-visible">
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={
            isActive
              ? "text-emerald-500 dark:text-emerald-400"
              : "text-muted-foreground"
          }
          points={points}
        />
      </svg>
    </div>
  );
}