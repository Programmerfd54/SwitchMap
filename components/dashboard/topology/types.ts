import { Node, Edge } from "reactflow";

export type DeviceType = "switch" | "router" | "firewall" | "server" | "access-point" | "endpoint";
export type DeviceStatus = "online" | "offline" | "warning";
export type ConnectionType = "ethernet" | "fiber" | "wireless" | "virtual";
export type ConnectionStatus = "up" | "down" | "degraded";
export type TopologyView = "physical" | "logical" | "vlan";

export interface TopologyDevice {
  id: string;
  name: string;
  type: DeviceType;
  status: DeviceStatus;
  ip_address: string;
  mac_address?: string;
  hostname?: string;
  location?: string;
  model?: string;
  vendor?: string;
  
  // Metrics
  cpu_usage?: number;
  memory_usage?: number;
  temperature?: number;
  uptime?: string;
  
  // Interfaces
  total_ports: number;
  active_ports: number;
  
  // Position (для layout)
  position?: {
    x: number;
    y: number;
  };
  
  // History
  cpu_history?: number[];
  memory_history?: number[];
  
  // Metadata
  vlan?: number;
  role?: string;
  notes?: string;
  os_version?: string;
  
  // Monitoring
  monitoring_enabled: boolean;
  snmp_enabled: boolean;
  ssh_enabled: boolean;
}

export interface TopologyConnection {
  id: string;
  source_device_id: string;
  target_device_id: string;
  source_port: string;
  target_port: string;
  type: ConnectionType;
  status: ConnectionStatus;
  
  // Details
  speed?: string; // "1 Gbps", "10 Gbps"
  duplex?: "full" | "half";
  vlan?: number;
  
  // Metrics
  utilization?: number; // percentage
  errors?: number;
  
  // Protocol
  protocol?: "LLDP" | "CDP" | "Manual";
  
  // Metadata
  label?: string;
  discovered_at?: string;
}

export interface TopologyStats {
  total_devices: number;
  online_devices: number;
  offline_devices: number;
  warning_devices: number;
  
  total_connections: number;
  active_connections: number;
  degraded_connections: number;
  
  network_health: number; // percentage
  avg_utilization: number; // percentage
}

export interface TopologyData {
  devices: TopologyDevice[];
  connections: TopologyConnection[];
  stats: TopologyStats;
}

// Context Menu Handlers
export interface DeviceContextMenuHandlers {
  onViewDetails: (device: TopologyDevice) => void;
  onViewInterfaces: (device: TopologyDevice) => void;
  onViewPerformance: (device: TopologyDevice) => void;
  onPingDevice: (device: TopologyDevice) => void;
  onSSHConnect: (device: TopologyDevice) => void;
  onRebootDevice: (device: TopologyDevice) => void;
  onLockPosition: (device: TopologyDevice) => void;
  onUnlockPosition: (device: TopologyDevice) => void;
  onCopyIP: (device: TopologyDevice) => void;
  onRemoveFromMap: (device: TopologyDevice) => void;
}

// React Flow types
export interface DeviceNodeData {
  device: TopologyDevice;
  onDeviceClick: (device: TopologyDevice) => void;
  isHighlighted?: boolean;
  onContextMenu?: DeviceContextMenuHandlers;
}

export interface ConnectionEdgeData {
  connection: TopologyConnection;
  onConnectionClick?: (connection: TopologyConnection) => void;
  isHighlighted?: boolean;
}

export type DeviceNode = Node<DeviceNodeData>;
export type ConnectionEdge = Edge<ConnectionEdgeData>;