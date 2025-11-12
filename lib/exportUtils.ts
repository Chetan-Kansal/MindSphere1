import { Node, Edge } from "reactflow";

export interface GraphData {
  nodes: Node[];
  edges: Edge[];
  metadata?: {
    title?: string;
    description?: string;
    createdAt?: string;
    updatedAt?: string;
  };
}

/**
 * Export utilities for diagram/graph data
 * Supports: JSON, PNG, SVG, PDF (with additional libraries)
 */

/**
 * Export graph as JSON
 * Useful for: saving, sharing, version control
 */
export function exportAsJSON(data: GraphData): string {
  return JSON.stringify(data, null, 2);
}

/**
 * Export graph as JSON file (downloads to user's computer)
 */
export function downloadAsJSON(data: GraphData, filename: string = "flowchart.json") {
  const json = exportAsJSON(data);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Export graph as compressed JSON (base64)
 * Useful for: URL sharing
 */
export function exportAsCompressed(data: GraphData): string {
  const json = JSON.stringify(data);
  // Simple compression: could use pako for better compression
  const compressed = btoa(json); // Base64 encode
  return compressed;
}

/**
 * Import graph from JSON
 */
export function importFromJSON(json: string): GraphData {
  try {
    return JSON.parse(json);
  } catch (error) {
    console.error("Failed to parse JSON:", error);
    throw new Error("Invalid JSON format");
  }
}

/**
 * Import graph from compressed format
 */
export function importFromCompressed(compressed: string): GraphData {
  try {
    const json = atob(compressed); // Base64 decode
    return JSON.parse(json);
  } catch (error) {
    console.error("Failed to decompress:", error);
    throw new Error("Invalid compressed format");
  }
}

/**
 * Generate shareable URL with encoded graph data
 * Requires backend or query parameter parsing
 */
export function generateShareUrl(
  data: GraphData,
  baseUrl: string = typeof window !== "undefined" ? window.location.origin : ""
): string {
  const compressed = exportAsCompressed(data);
  return `${baseUrl}?graph=${encodeURIComponent(compressed)}`;
}

/**
 * Extract graph data from URL query params
 */
export function loadFromUrl(): GraphData | null {
  if (typeof window === "undefined") return null;

  const params = new URLSearchParams(window.location.search);
  const graphParam = params.get("graph");

  if (!graphParam) return null;

  try {
    const compressed = decodeURIComponent(graphParam);
    return importFromCompressed(compressed);
  } catch (error) {
    console.error("Failed to load graph from URL:", error);
    return null;
  }
}

/**
 * Export as CSV (simple flat format)
 * Useful for: spreadsheet import, data analysis
 */
export function exportAsCSV(data: GraphData): string {
  let csv = "Type,ID,Label,X,Y,Connected To\n";

  // Add nodes
  data.nodes.forEach((node) => {
    const connectedTo = data.edges
      .filter((e) => e.source === node.id)
      .map((e) => e.target)
      .join(";");

    const label = (node.data?.label || "").replace(/"/g, '""'); // Escape quotes
    const x = node.position?.x || 0;
    const y = node.position?.y || 0;

    csv += `Node,"${node.id}","${label}",${x},${y},"${connectedTo}"\n`;
  });

  return csv;
}

/**
 * Download as CSV file
 */
export function downloadAsCSV(data: GraphData, filename: string = "flowchart.csv") {
  const csv = exportAsCSV(data);
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Export as SVG (requires canvas element)
 * Note: Requires html2canvas or similar library
 * Install: npm install html2canvas
 */
export async function exportAsSVG(
  canvasElement: HTMLElement,
  filename: string = "flowchart.svg"
) {
  try {
    // Get SVG from React Flow container
    const svg = canvasElement.querySelector("svg");
    if (!svg) throw new Error("SVG element not found");

    // Clone SVG for modification
    const clonedSvg = svg.cloneNode(true) as SVGElement;
    const svgData = new XMLSerializer().serializeToString(clonedSvg);

    // Create blob and download
    const blob = new Blob([svgData], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Failed to export as SVG:", error);
    throw error;
  }
}

/**
 * Export as PNG (requires html2canvas)
 * Install: npm install html2canvas
 */
export async function exportAsPNG(
  canvasElement: HTMLElement,
  filename: string = "flowchart.png"
) {
  try {
    // Dynamic import to avoid bundling if not used
    const html2canvas = (await import("html2canvas")).default;

    const canvas = await html2canvas(canvasElement, {
      backgroundColor: "#ffffff",
      scale: 2, // High DPI
      logging: false,
    });

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error("Failed to export as PNG:", error);
    console.info("Install html2canvas: npm install html2canvas");
    throw error;
  }
}

/**
 * Export as PDF (requires jsPDF)
 * Install: npm install jspdf
 */
export async function exportAsPDF(
  canvasElement: HTMLElement,
  filename: string = "flowchart.pdf"
) {
  try {
    const jsPDF = (await import("jspdf")).jsPDF;
    const html2canvas = (await import("html2canvas")).default;

    const canvas = await html2canvas(canvasElement, {
      backgroundColor: "#ffffff",
      scale: 2,
      logging: false,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save(filename);
  } catch (error) {
    console.error("Failed to export as PDF:", error);
    console.info("Install jsPDF: npm install jspdf");
    throw error;
  }
}

/**
 * Copy graph data to clipboard as JSON
 */
export async function copyToClipboard(data: GraphData): Promise<boolean> {
  try {
    const json = exportAsJSON(data);
    await navigator.clipboard.writeText(json);
    return true;
  } catch (error) {
    console.error("Failed to copy to clipboard:", error);
    return false;
  }
}

/**
 * Copy share URL to clipboard
 */
export async function copyShareUrl(data: GraphData): Promise<string> {
  const url = generateShareUrl(data);
  try {
    await navigator.clipboard.writeText(url);
    return url;
  } catch (error) {
    console.error("Failed to copy URL to clipboard:", error);
    throw error;
  }
}

/**
 * Helper to create a sample export data structure
 */
export function createSampleGraphData(): GraphData {
  return {
    nodes: [
      {
        id: "1",
        data: { label: "Start" },
        position: { x: 0, y: 0 },
        type: "card",
      },
      {
        id: "2",
        data: { label: "Process" },
        position: { x: 300, y: 150 },
        type: "card",
      },
      {
        id: "3",
        data: { label: "End" },
        position: { x: 600, y: 0 },
        type: "card",
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", animated: true },
      { id: "e2-3", source: "2", target: "3", animated: true },
    ],
    metadata: {
      title: "Sample Flowchart",
      description: "A simple flowchart example",
      createdAt: new Date().toISOString(),
    },
  };
}

/**
 * Validate graph data structure
 */
export function validateGraphData(data: any): data is GraphData {
  return (
    data &&
    typeof data === "object" &&
    Array.isArray(data.nodes) &&
    Array.isArray(data.edges) &&
    data.nodes.every(
      (n: any) =>
        n.id &&
        n.data &&
        n.position &&
        typeof n.position.x === "number" &&
        typeof n.position.y === "number"
    ) &&
    data.edges.every(
      (e: any) =>
        e.id &&
        e.source &&
        e.target
    )
  );
}
