"use client";

import { useCallback, useMemo, useImperativeHandle, forwardRef, useEffect } from "react";
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  BackgroundVariant,
  Panel,
  useReactFlow,
  ReactFlowProvider,
} from "reactflow";
import "reactflow/dist/style.css";
import { DeviceNode } from "./device-node";
import { AnimatedTrafficEdge } from "./animate-traffic-edge";
import {
  TopologyDevice,
  TopologyConnection,
  DeviceNode as DeviceNodeType,
  ConnectionEdge as ConnectionEdgeType,
  DeviceContextMenuHandlers,
  TopologyView,
} from "./types";

interface TopologyCanvasProps {
  devices: TopologyDevice[];
  connections: TopologyConnection[];
  onDeviceClick: (device: TopologyDevice) => void;
  onConnectionClick?: (connection: TopologyConnection) => void;
  highlightedPath?: string[];
  highlightedConnections?: TopologyConnection[];
  contextMenuHandlers?: DeviceContextMenuHandlers;
  currentView: TopologyView;
}

export interface TopologyCanvasRef {
  zoomIn: () => void;
  zoomOut: () => void;
  fitView: () => void;
  autoLayout: () => void;
}

const nodeTypes = {
  device: DeviceNode,
};

const edgeTypes = {
  animated: AnimatedTrafficEdge,
};

// ========== РАЗНЫЕ РАСКЛАДКИ ==========

// 1. Физическая топология (сетка)
const generatePhysicalLayout = (
  devices: TopologyDevice[]
): Map<string, { x: number; y: number }> => {
  const positions = new Map<string, { x: number; y: number }>();
  const cols = Math.ceil(Math.sqrt(devices.length));
  const horizontalSpacing = 300;
  const verticalSpacing = 250;

  devices.forEach((device, index) => {
    const row = Math.floor(index / cols);
    const col = index % cols;
    positions.set(device.id, {
      x: col * horizontalSpacing,
      y: row * verticalSpacing,
    });
  });

  return positions;
};

// 2. Логическая топология (иерархическая: Core -> Distribution -> Access)
const generateLogicalLayout = (
  devices: TopologyDevice[]
): Map<string, { x: number; y: number }> => {
  const positions = new Map<string, { x: number; y: number }>();
  
  // Группируем по типам (логические слои)
  const layers = {
    core: devices.filter(d => 
      d.type === "router" || 
      (d.type === "switch" && d.name.toLowerCase().includes("core"))
    ),
    distribution: devices.filter(d => 
      d.type === "firewall" || 
      d.type === "server" ||
      (d.type === "switch" && !d.name.toLowerCase().includes("core") && !d.name.toLowerCase().includes("access"))
    ),
    access: devices.filter(d => 
      d.type === "access-point" || 
      d.type === "endpoint" ||
      (d.type === "switch" && d.name.toLowerCase().includes("access"))
    ),
  };

  const layerSpacing = 300;
  let currentY = 100;

  // Размещаем каждый слой
  Object.entries(layers).forEach(([layerName, layerDevices]) => {
    if (layerDevices.length === 0) return;
    
    const horizontalSpacing = 1200 / (layerDevices.length + 1);
    
    layerDevices.forEach((device, index) => {
      positions.set(device.id, {
        x: (index + 1) * horizontalSpacing,
        y: currentY,
      });
    });
    
    currentY += layerSpacing;
  });

  return positions;
};

// 3. VLAN топология (группировка по VLAN)
const generateVLANLayout = (
  devices: TopologyDevice[]
): Map<string, { x: number; y: number }> => {
  const positions = new Map<string, { x: number; y: number }>();
  
  // Группируем по VLAN
  const vlanGroups = devices.reduce((acc, device) => {
    const vlan = device.vlan || 1;
    if (!acc[vlan]) acc[vlan] = [];
    acc[vlan].push(device);
    return acc;
  }, {} as Record<number, TopologyDevice[]>);

  const vlans = Object.keys(vlanGroups).sort((a, b) => Number(a) - Number(b));
  const horizontalSpacing = 400;
  const verticalSpacing = 250;

  vlans.forEach((vlanStr, vlanIndex) => {
    const vlanDevices = vlanGroups[Number(vlanStr)];
    const baseX = vlanIndex * horizontalSpacing;
    
    vlanDevices.forEach((device, deviceIndex) => {
      positions.set(device.id, {
        x: baseX,
        y: deviceIndex * verticalSpacing + 100,
      });
    });
  });

  return positions;
};

// Выбор layout в зависимости от view mode
const generateLayout = (
  devices: TopologyDevice[],
  viewMode: TopologyView
): Map<string, { x: number; y: number }> => {
  switch (viewMode) {
    case "physical":
      return generatePhysicalLayout(devices);
    case "logical":
      return generateLogicalLayout(devices);
    case "vlan":
      return generateVLANLayout(devices);
    default:
      return generatePhysicalLayout(devices);
  }
};

// Internal component with access to ReactFlow instance
function TopologyCanvasInternal(
  {
    devices,
    connections,
    onDeviceClick,
    onConnectionClick,
    highlightedPath = [],
    highlightedConnections = [],
    contextMenuHandlers,
    currentView,
  }: TopologyCanvasProps,
  ref: React.Ref<TopologyCanvasRef>
) {
  const reactFlowInstance = useReactFlow();

  // Expose zoom controls to parent component
  useImperativeHandle(ref, () => ({
    zoomIn: () => {
      reactFlowInstance.zoomIn();
    },
    zoomOut: () => {
      reactFlowInstance.zoomOut();
    },
    fitView: () => {
      reactFlowInstance.fitView({ padding: 0.2, duration: 300 });
    },
    autoLayout: () => {
      // Regenerate layout and update nodes
      const newPositions = generateLayout(devices, currentView);
      setNodes((nds) =>
        nds.map((node) => ({
          ...node,
          position: newPositions.get(node.id) || node.position,
        }))
      );
      // Fit view after layout
      setTimeout(() => {
        reactFlowInstance.fitView({ padding: 0.2, duration: 500 });
      }, 100);
    },
  }));

  // Генерируем позиции для устройств в зависимости от view mode
  const devicePositions = useMemo(
    () => generateLayout(devices, currentView),
    [devices, currentView]
  );

  // Создаем Set для быстрой проверки выделенных элементов
  const highlightedDeviceIds = useMemo(
    () => new Set(highlightedPath),
    [highlightedPath]
  );

  const highlightedConnectionIds = useMemo(
    () => new Set(highlightedConnections.map(c => c.id)),
    [highlightedConnections]
  );

  // Преобразуем устройства в nodes
  const initialNodes: DeviceNodeType[] = useMemo(
    () =>
      devices.map((device) => {
        const isHighlighted = highlightedDeviceIds.has(device.id);
        
        return {
          id: device.id,
          type: "device",
          position: devicePositions.get(device.id) || { x: 0, y: 0 },
          data: {
            device,
            onDeviceClick,
            isHighlighted,
            onContextMenu: contextMenuHandlers,
          },
          style: isHighlighted ? {
            zIndex: 1000,
          } : undefined,
        };
      }),
    [devices, devicePositions, onDeviceClick, highlightedDeviceIds, contextMenuHandlers]
  );

  // Преобразуем соединения в edges
  const initialEdges: ConnectionEdgeType[] = useMemo(
    () =>
      connections.map((connection) => {
        const isHighlighted = highlightedConnectionIds.has(connection.id);
        
        return {
          id: connection.id,
          source: connection.source_device_id,
          target: connection.target_device_id,
          type: "animated",
          animated: connection.status === "degraded" || isHighlighted,
          data: {
            connection,
            onConnectionClick,
            isHighlighted,
          },
          style: isHighlighted ? {
            zIndex: 999,
          } : undefined,
          zIndex: isHighlighted ? 999 : undefined,
        };
      }),
    [connections, onConnectionClick, highlightedConnectionIds]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Обновляем nodes и edges когда меняются devices или connections
  useEffect(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  useEffect(() => {
    setEdges(initialEdges);
  }, [initialEdges, setEdges]);

  // Обновляем позиции при смене view mode
  useEffect(() => {
    const newPositions = generateLayout(devices, currentView);
    setNodes((nds) =>
      nds.map((node) => ({
        ...node,
        position: newPositions.get(node.id) || node.position,
      }))
    );

    // Автоматически вписываем в экран при смене режима
    setTimeout(() => {
      reactFlowInstance.fitView({ padding: 0.2, duration: 500 });
    }, 100);
  }, [currentView, devices, reactFlowInstance, setNodes]);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // Цвета для minimap
  const nodeColor = (node: Node) => {
    const device = (node.data as any)?.device;
    if (!device) return "#888";

    // Выделенные устройства синим
    if ((node.data as any)?.isHighlighted) {
      return "#3b82f6"; // blue-500
    }

    switch (device.status) {
      case "online":
        return "#10b981"; // emerald-500
      case "warning":
        return "#f59e0b"; // amber-500
      case "offline":
        return "#ef4444"; // red-500
      default:
        return "#888";
    }
  };

  const getViewModeLabel = (mode: TopologyView) => {
    switch (mode) {
      case "physical":
        return "Физическая топология";
      case "logical":
        return "Логическая структура";
      case "vlan":
        return "Топология VLAN";
    }
  };

  return (
    <div className="w-full h-full rounded-lg border bg-muted/20">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        minZoom={0.1}
        maxZoom={2}
        defaultEdgeOptions={{
          type: "smoothstep",
          animated: false,
          style: { stroke: "#888", strokeWidth: 2 },
        }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
        
        <Controls 
          className="!border !rounded-lg !shadow-lg"
          showInteractive={false}
        />
        
        <MiniMap
          nodeColor={nodeColor}
          className="!border !rounded-lg !shadow-lg"
          zoomable
          pannable
        />

        <Panel position="bottom-left" className="bg-background/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg">
          <div className="space-y-2 text-xs">
            <div className="font-semibold">Режим: {getViewModeLabel(currentView)}</div>
            <div className="border-t pt-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span>Онлайн</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span>Предупреждение</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span>Офлайн</span>
              </div>
            </div>
            {highlightedPath.length > 0 && (
              <div className="border-t pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span>Выбранный путь</span>
                </div>
              </div>
            )}
          </div>
        </Panel>

        {/* Info Panel */}
        <Panel position="top-left" className="bg-background/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg">
          <div className="space-y-1 text-xs">
            <div className="font-semibold">Подсказки:</div>
            <div>ЛКМ - Детали устройства</div>
            <div>ПКМ - Контекстное меню</div>
            <div>Drag - Перемещение</div>
            <div>Колесо - Zoom</div>
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
}

// Wrap with forwardRef
const TopologyCanvasInternalWithRef = forwardRef(TopologyCanvasInternal);

// Export component wrapped with ReactFlowProvider
export const TopologyCanvas = forwardRef<TopologyCanvasRef, TopologyCanvasProps>(
  (props, ref) => (
    <ReactFlowProvider>
      <TopologyCanvasInternalWithRef {...props} ref={ref} />
    </ReactFlowProvider>
  )
);

TopologyCanvas.displayName = "TopologyCanvas";