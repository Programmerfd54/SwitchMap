import { prisma } from "@/lib/prisma";

// Store topology data in memory (in production, use database)
let topologyCache: any = null;

export interface TopologyNode {
  id: string;
  name: string;
  type: string;
  position: { x: number; y: number };
  status: "online" | "offline" | "warning";
}

export interface TopologyLink {
  source: string;
  target: string;
  type: string;
  status: "active" | "inactive";
}

export interface Topology {
  nodes: TopologyNode[];
  links: TopologyLink[];
  lastModified: number;
}

export const createDefaultTopology = async (): Promise<Topology> => {
  const devices = await prisma.device.findMany({
    take: 10,
    orderBy: { id: "asc" },
  });

  const nodes: TopologyNode[] = devices.map((device, index) => ({
    id: device.id.toString(),
    name: device.name || `Device-${index + 1}`,
    type: device.type || "switch",
    position: {
      x: 100 + (index % 5) * 200,
      y: 100 + Math.floor(index / 5) * 200,
    },
    status: device.active && device.active > BigInt(0) ? "online" : "offline",
  }));

  const links: TopologyLink[] = [];
  for (let i = 0; i < nodes.length - 1; i++) {
    links.push({
      source: nodes[i].id,
      target: nodes[i + 1].id,
      type: "ethernet",
      status: "active",
    });
  }

  return {
    nodes,
    links,
    lastModified: Date.now(),
  };
};

export const getTopology = async (): Promise<Topology> => {
  if (topologyCache) {
    return topologyCache;
  }

  const topology = await createDefaultTopology();
  topologyCache = topology;
  return topology;
};

export const saveTopology = async (topology: Topology) => {
  topologyCache = {
    ...topology,
    lastModified: Date.now(),
  };
  return topologyCache;
};

export const updateNodePosition = async (
  nodeId: string,
  position: { x: number; y: number }
) => {
  if (!topologyCache) {
    await getTopology();
  }

  const topology = topologyCache;
  const node = topology.nodes.find((n: any) => n.id === nodeId);

  if (node) {
    node.position = position;
    topologyCache.lastModified = Date.now();
  }

  return topology;
};

export const addLink = async (source: string, target: string) => {
  if (!topologyCache) {
    await getTopology();
  }

  const topology = topologyCache;

  // Check if link already exists
  const existingLink = topology.links.find(
    (l: any) =>
      (l.source === source && l.target === target) ||
      (l.source === target && l.target === source)
  );

  if (!existingLink) {
    topology.links.push({
      source,
      target,
      type: "ethernet",
      status: "active",
    });
  }

  topologyCache.lastModified = Date.now();
  return topology;
};

export const removeLink = async (source: string, target: string) => {
  if (!topologyCache) {
    await getTopology();
  }

  const topology = topologyCache;
  topology.links = topology.links.filter(
    (l: any) =>
      !((l.source === source && l.target === target) ||
        (l.source === target && l.target === source))
  );

  topologyCache.lastModified = Date.now();
  return topology;
};
