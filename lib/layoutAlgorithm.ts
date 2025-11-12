"use client";

/**
 * Smart Layout Algorithm
 * Automatically positions nodes to avoid overlaps and maintain visual clarity
 * Adapts layout based on content type:
 * - Conceptual: Circular/radial layout with central concept
 * - Procedural: Linear or hierarchical layout with numbered progression
 * - Math: Hierarchical with formula at top
 */

export interface Position {
  x: number;
  y: number;
}

export interface Node {
  id: string;
  type?: string;
  level?: number;
}

const NODE_WIDTH = 300;
const NODE_HEIGHT = 150;
const HORIZONTAL_SPACING = 400;
const VERTICAL_SPACING = 250;
const RADIUS = 400; // For circular/radial layouts

/**
 * Hierarchical layout - used for procedural and math queries
 * Arranges nodes in levels/tiers
 */
export function layoutHierarchical(nodes: Node[]): Record<string, Position> {
  const positions: Record<string, Position> = {};
  const levelGroups = new Map<number, Node[]>();

  // Group nodes by level
  nodes.forEach((node) => {
    const level = node.level || 0;
    if (!levelGroups.has(level)) levelGroups.set(level, []);
    levelGroups.get(level)!.push(node);
  });

  // Position each level
  Array.from(levelGroups.entries()).forEach(([level, nodesInLevel]) => {
    const levelY = level * VERTICAL_SPACING;
    const totalWidth = nodesInLevel.length * HORIZONTAL_SPACING;
    const startX = -totalWidth / 2;

    nodesInLevel.forEach((node, index) => {
      positions[node.id] = {
        x: startX + index * HORIZONTAL_SPACING,
        y: levelY,
      };
    });
  });

  return positions;
}

/**
 * Circular/radial layout - used for conceptual queries
 * Arranges nodes in a circle with central concept
 */
export function layoutCircular(nodes: Node[]): Record<string, Position> {
  const positions: Record<string, Position> = {};

  if (nodes.length === 0) return positions;

  // First node (root/central concept) at center
  positions[nodes[0].id] = { x: 0, y: 0 };

  if (nodes.length === 1) return positions;

  // Remaining nodes arranged in circle
  const remainingNodes = nodes.slice(1);
  const angleSlice = (2 * Math.PI) / remainingNodes.length;

  remainingNodes.forEach((node, index) => {
    const angle = index * angleSlice;
    positions[node.id] = {
      x: RADIUS * Math.cos(angle),
      y: RADIUS * Math.sin(angle),
    };
  });

  return positions;
}

/**
 * Linear layout - used for procedural step-by-step queries
 * Arranges nodes in a single column or row
 */
export function layoutLinear(nodes: Node[], direction: "vertical" | "horizontal" = "vertical"): Record<string, Position> {
  const positions: Record<string, Position> = {};

  nodes.forEach((node, index) => {
    if (direction === "vertical") {
      positions[node.id] = {
        x: 0,
        y: index * VERTICAL_SPACING,
      };
    } else {
      positions[node.id] = {
        x: index * HORIZONTAL_SPACING,
        y: 0,
      };
    }
  });

  return positions;
}

/**
 * Grid layout - balanced layout for general use
 * Arranges nodes in a grid pattern
 */
export function layoutGrid(nodes: Node[], itemsPerRow: number = 3): Record<string, Position> {
  const positions: Record<string, Position> = {};

  nodes.forEach((node, index) => {
    const row = Math.floor(index / itemsPerRow);
    const col = index % itemsPerRow;
    const totalWidth = itemsPerRow * HORIZONTAL_SPACING;
    const startX = -totalWidth / 2;

    positions[node.id] = {
      x: startX + col * HORIZONTAL_SPACING,
      y: row * VERTICAL_SPACING,
    };
  });

  return positions;
}

/**
 * Force-directed layout - organic, flowing layout
 * Simulates physics-based node repulsion for natural spacing
 */
export function layoutForceDirected(
  nodes: Node[],
  edges: Array<{ source: string; target: string }> = [],
  iterations: number = 50
): Record<string, Position> {
  const positions: Record<string, Position> = {};
  const velocity: Record<string, Position> = {};

  // Initialize random positions
  nodes.forEach((node) => {
    positions[node.id] = {
      x: Math.random() * 400 - 200,
      y: Math.random() * 400 - 200,
    };
    velocity[node.id] = { x: 0, y: 0 };
  });

  // Simulate physics
  for (let iter = 0; iter < iterations; iter++) {
    const forces: Record<string, Position> = {};

    nodes.forEach((node) => {
      forces[node.id] = { x: 0, y: 0 };
    });

    // Repulsive forces between all nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const nodeA = nodes[i];
        const nodeB = nodes[j];
        const posA = positions[nodeA.id];
        const posB = positions[nodeB.id];

        const dx = posB.x - posA.x;
        const dy = posB.y - posA.y;
        const distance = Math.sqrt(dx * dx + dy * dy) + 1; // Avoid division by zero

        const repulsion = 10000 / (distance * distance);
        const forceX = (repulsion * dx) / distance;
        const forceY = (repulsion * dy) / distance;

        forces[nodeA.id].x -= forceX;
        forces[nodeA.id].y -= forceY;
        forces[nodeB.id].x += forceX;
        forces[nodeB.id].y += forceY;
      }
    }

    // Attractive forces along edges
    edges.forEach(({ source, target }) => {
      const posA = positions[source];
      const posB = positions[target];

      if (!posA || !posB) return;

      const dx = posB.x - posA.x;
      const dy = posB.y - posA.y;
      const distance = Math.sqrt(dx * dx + dy * dy) + 1;

      const attraction = distance * 0.1;
      const forceX = (attraction * dx) / distance;
      const forceY = (attraction * dy) / distance;

      forces[source].x += forceX;
      forces[source].y += forceY;
      forces[target].x -= forceX;
      forces[target].y -= forceY;
    });

    // Update positions
    nodes.forEach((node) => {
      const force = forces[node.id];
      velocity[node.id].x = (velocity[node.id].x + force.x) * 0.9;
      velocity[node.id].y = (velocity[node.id].y + force.y) * 0.9;

      positions[node.id].x += velocity[node.id].x;
      positions[node.id].y += velocity[node.id].y;
    });
  }

  return positions;
}

/**
 * Auto-layout selector - chooses layout algorithm based on content type
 */
export function autoLayout(
  nodes: Node[],
  edges: Array<{ source: string; target: string }>,
  contentType: "conceptual" | "procedural" | "math" | "general"
): Record<string, Position> {
  switch (contentType) {
    case "conceptual":
      return layoutCircular(nodes);
    case "procedural":
      return layoutLinear(nodes, "vertical");
    case "math":
      return layoutHierarchical(nodes);
    default:
      return layoutGrid(nodes);
  }
}
