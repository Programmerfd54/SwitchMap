// Interface types
export type InterfaceStatus = "up" | "down" | "admin-down";

export interface Interface {
  id: number;
  device_id: number;
  device_name: string;
  name: string;
  alias?: string;
  status: InterfaceStatus;
  speed: number; // Mbps
  speed_text: string;
  description: string | null;
  rx_bytes: number;
  tx_bytes: number;
  rx_packets: number;
  tx_packets: number;
  rx_rate: number; // Mbps current
  tx_rate: number; // Mbps current
  errors: number;
  drops: number;
  utilization: number; // Percentage 0-100
  last_updated: string;
  history?: number[]; // For sparkline (8 points)
}

export interface InterfaceStats {
  total: number;
  up: number;
  down: number;
  totalTraffic: string;
  avgUtilization: number;
}

export interface InterfaceFiltersState {
  search: string;
  status: string;
  device: string;
  utilization: string;
}