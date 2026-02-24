"use client";

import { memo } from "react";
import { EdgeProps, getBezierPath, EdgeLabelRenderer, BaseEdge } from "reactflow";
import { Badge } from "@/components/ui/badge";
import { ConnectionEdgeData } from "./types";

const getEdgeColor = (status: "up" | "down" | "degraded") => {
  switch (status) {
    case "up":
      return "#10b981"; // emerald-500
    case "degraded":
      return "#f59e0b"; // amber-500
    case "down":
      return "#ef4444"; // red-500
  }
};

const getEdgeStyle = (
  status: "up" | "down" | "degraded",
  animated: boolean
) => {
  return {
    stroke: getEdgeColor(status),
    strokeWidth: 2,
    ...(animated && { strokeDasharray: "5,5" }),
  };
};

export const ConnectionEdge = memo(({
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

  if (!connection) {
    return null;
  }

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const edgeStyle = getEdgeStyle(
    connection.status,
    connection.status === "degraded"
  );

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        style={{...style, ...edgeStyle}}
      />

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
            variant="secondary"
            className="text-xs bg-background/95 backdrop-blur-sm shadow-sm border"
          >
            {connection.speed || "Unknown"}
          </Badge>
        </div>
      </EdgeLabelRenderer>
    </>
  );
});

ConnectionEdge.displayName = "ConnectionEdge";