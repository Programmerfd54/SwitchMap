"use client";

import { memo } from "react";
import { EdgeProps, getBezierPath, EdgeLabelRenderer, BaseEdge } from "reactflow";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { ConnectionEdgeData } from "./types";

// Компонент частицы трафика
function TrafficParticle({
  path,
  speed,
  color,
  delay = 0,
}: {
  path: string;
  speed: number;
  color: string;
  delay?: number;
}) {
  return (
    <circle r="3" fill={color}>
      <animateMotion
        dur={`${speed}s`}
        repeatCount="indefinite"
        path={path}
        begin={`${delay}s`}
      />
    </circle>
  );
}

// Компонент стрелки направления
function DirectionArrow({
  x,
  y,
  rotation,
  color,
}: {
  x: number;
  y: number;
  rotation: number;
  color: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation})`}>
      <polygon
        points="0,-4 8,0 0,4"
        fill={color}
        opacity="0.6"
      />
    </g>
  );
}

const getEdgeColor = (status: "up" | "down" | "degraded", isHighlighted?: boolean) => {
  if (isHighlighted) return "#3b82f6"; // blue-500
  
  switch (status) {
    case "up":
      return "#10b981"; // emerald-500
    case "degraded":
      return "#f59e0b"; // amber-500
    case "down":
      return "#ef4444"; // red-500
  }
};

// Вычисляем угол для стрелки
function calculateArrowRotation(sourceX: number, sourceY: number, targetX: number, targetY: number): number {
  const dx = targetX - sourceX;
  const dy = targetY - sourceY;
  return Math.atan2(dy, dx) * (180 / Math.PI);
}

export const AnimatedTrafficEdge = memo(({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  data,
  markerEnd,
}: EdgeProps<ConnectionEdgeData>) => {
  const connection = data?.connection;
  const isHighlighted = data?.isHighlighted || false;
  
  if (!connection) return null;

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const color = getEdgeColor(connection.status, isHighlighted);
  const utilization = connection.utilization || 0;
  
  // Количество частиц зависит от утилизации
  const particleCount = Math.max(1, Math.floor(utilization / 20));
  
  // Скорость зависит от утилизации (выше = быстрее)
  const baseSpeed = 3;
  const speed = Math.max(1, baseSpeed - (utilization / 100) * 2);

  // Толщина линии зависит от утилизации или highlight
  const baseStrokeWidth = isHighlighted ? 4 : 2;
  const strokeWidth = baseStrokeWidth + (utilization / 100) * 4;

  // Вычисляем позицию и угол стрелки (середина edge)
  const arrowRotation = calculateArrowRotation(sourceX, sourceY, targetX, targetY);

  return (
    <>
      {/* Main edge */}
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          stroke: color,
          strokeWidth,
          opacity: isHighlighted ? 0.9 : 0.6,
        }}
      />

      {/* Traffic particles - только если статус UP */}
      {connection.status === "up" && (
        <g>
          {Array.from({ length: particleCount }).map((_, i) => (
            <TrafficParticle
              key={`particle-${id}-${i}`}
              path={edgePath}
              speed={speed}
              color={color}
              delay={i * (speed / particleCount)} // Равномерное распределение
            />
          ))}
        </g>
      )}

      {/* Direction arrow */}
      {connection.status === "up" && (
        <DirectionArrow
          x={labelX}
          y={labelY - 20} // Чуть выше label
          rotation={arrowRotation}
          color={color}
        />
      )}

      {/* Glowing effect для высокой утилизации или highlight */}
      {(utilization > 80 || isHighlighted) && (
        <BaseEdge
          id={`${id}-glow`}
          path={edgePath}
          style={{
            stroke: color,
            strokeWidth: strokeWidth + 4,
            opacity: 0.3,
            filter: "blur(4px)",
          }}
        />
      )}

      {/* Pulsing effect для highlighted */}
      {isHighlighted && (
        <BaseEdge
          id={`${id}-pulse`}
          path={edgePath}
          style={{
            stroke: color,
            strokeWidth: strokeWidth + 2,
            opacity: 0.5,
          }}
        />
      )}

      {/* Label */}
      <EdgeLabelRenderer>
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: "all",
          }}
          className="nodrag nopan"
        >
          <Badge
            variant={utilization > 80 ? "destructive" : isHighlighted ? "default" : "secondary"}
            className="text-xs bg-background/95 backdrop-blur-sm shadow-sm border"
          >
            {connection.speed} • {utilization}%
            {connection.errors && connection.errors > 0 && (
              <span className="ml-1 text-red-600">⚠ {connection.errors}</span>
            )}
          </Badge>
        </div>
      </EdgeLabelRenderer>
    </>
  );
});

AnimatedTrafficEdge.displayName = "AnimatedTrafficEdge";