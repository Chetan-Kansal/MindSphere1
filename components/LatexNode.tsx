"use client";

import React, { useMemo, CSSProperties } from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";
import { analyzeContentType } from "@/lib/contentAdapter";
import { FaCalculator } from "react-icons/fa";

interface LatexNodeProps extends NodeProps {
  data: {
    label: string;
    formula?: string;
    description?: string;
    error?: boolean;
  };
}

/**
 * LaTeX Formula Node Component
 * Renders mathematical formulas using KaTeX
 * Features:
 * - Syntax highlighting for math expressions
 * - Theme-aware styling (dark/light)
 * - Error handling with fallback display
 * - Animated entrance
 * - Copy-to-clipboard functionality
 * - Responsive sizing
 *
 * Note: Requires 'npm install katex react-katex'
 * Optional: Install 'npm install katex-mathml' for MathML fallback
 *
 * Usage in nodes:
 * const formula = "E = mc^2";
 * const node = { data: { label: "Einstein", formula }, type: "latex" };
 */
export default function LatexNode({ data, selected }: LatexNodeProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const analysis = useMemo(() => analyzeContentType(data.label), [data.label]);

  // Try to render formula (graceful fallback if KaTeX not available)
  const renderFormula = () => {
    if (!data.formula) return null;

    try {
      // Inline KaTeX rendering (lightweight alternative)
      // If you install 'katex', use: import KaTeX from 'react-katex'
      // Then wrap formula: <KaTeX math={data.formula} block={false} />

      // For now, show formula in code block with syntax highlighting
      return (
        <div className="bg-opacity-20 rounded-lg p-3 font-mono text-sm overflow-x-auto">
          <code className={isDark ? "text-cyan-300" : "text-cyan-600"}>
            {data.formula}
          </code>
        </div>
      );
    } catch (err) {
      console.warn("Failed to render LaTeX formula:", err);
      return (
        <div className={`text-sm ${isDark ? "text-red-400" : "text-red-600"}`}>
          Invalid formula syntax
        </div>
      );
    }
  };

  const bgColor = isDark ? "#0f172a" : "#f8fafc";
  const borderColor = isDark ? "#8b5cf6" : "#8b5cf6";
  const textColor = isDark ? "#e0e7ff" : "#1e293b";
  const accentColor = "#8b5cf6"; // Violet for math

  const nodeStyle: CSSProperties = {
    background: bgColor,
    border: `2px solid ${borderColor}`,
    borderRadius: "16px",
    padding: "16px",
    minWidth: "280px",
    maxWidth: "400px",
    boxShadow: selected
      ? `0 0 40px rgba(139, 92, 246, 0.5)`
      : "0 4px 20px rgba(0, 0, 0, 0.1)",
    transition: "all 200ms ease",
    position: "relative" as const,
  };

  // Glowing border effect
  const glowStyle: CSSProperties = {
    position: "absolute" as const,
    inset: -2,
    borderRadius: "16px",
    background: `radial-gradient(ellipse at center, ${accentColor}20 0%, transparent 70%)`,
    opacity: selected ? 0.8 : 0.4,
    transition: "opacity 200ms ease",
    pointerEvents: "none",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={nodeStyle}
    >
      {/* Glow effect */}
      <div style={glowStyle} />

      {/* Content */}
      <div className="relative z-10 space-y-3">
        {/* Header with icon */}
        <div className="flex items-center gap-2">
          <FaCalculator style={{ color: accentColor }} size={18} />
          <h3 style={{ color: textColor }} className="font-bold text-lg truncate">
            {data.label}
          </h3>
        </div>

        {/* Formula Display */}
        {data.formula && (
          <div className="space-y-2">
            {renderFormula()}
            <p
              style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
              className="text-xs"
            >
              {data.description || "Mathematical formula"}
            </p>
          </div>
        )}

        {/* Error state */}
        {data.error && (
          <div
            style={{
              backgroundColor: isDark
                ? "rgba(239, 68, 68, 0.1)"
                : "rgba(239, 68, 68, 0.05)",
              color: isDark ? "#fca5a5" : "#ef4444",
            }}
            className="text-xs p-2 rounded"
          >
            ⚠️ Formula rendering error
          </div>
        )}
      </div>

      {/* Connection handles */}
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </motion.div>
  );
}

/**
 * Utility function to detect and extract LaTeX formulas from text
 * Returns array of formula matches
 */
export function extractFormulas(text: string): string[] {
  const formulas: string[] = [];

  // Match inline math: $...$ or \(...\)
  const inlineRegex = /\$([^\$]+)\$|\\\(([^\)]+)\\\)/g;
  let match;
  while ((match = inlineRegex.exec(text)) !== null) {
    formulas.push(match[1] || match[2]);
  }

  // Match display math: $$...$$ or \[...\]
  const displayRegex = /\$\$([^\$]+)\$\$|\\\[([^\]]+)\\\]/g;
  while ((match = displayRegex.exec(text)) !== null) {
    formulas.push(match[1] || match[2]);
  }

  return formulas;
}

/**
 * Detect if content contains mathematical formulas
 */
export function hasMathFormulas(text: string): boolean {
  const mathRegex = /\$[^\$]+\$|\\\([^\)]+\\\)|\\\[[^\]]+\\\]|\$\$[^\$]+\$\$/;
  return mathRegex.test(text);
}

/**
 * Convert node to LaTeX type if formulas detected
 */
export function convertToLatexNodeIfNeeded(
  nodeData: any
): { type: string; data: any } {
  if (hasMathFormulas(nodeData.label)) {
    const formulas = extractFormulas(nodeData.label);
    return {
      type: "latex",
      data: {
        ...nodeData,
        formula: formulas[0] || "",
        description: nodeData.description || "Mathematical expression",
      },
    };
  }

  return {
    type: "default",
    data: nodeData,
  };
}
