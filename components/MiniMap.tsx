"use client";

import React from "react";
import { MiniMap as ReactFlowMiniMap } from "reactflow";
import { useTheme } from "@/lib/ThemeContext";

/**
 * Enhanced Mini Map Component
 * Provides visual overview of entire diagram with click-to-navigate functionality
 * Features:
 * - Theme-aware styling (dark/light modes)
 * - Interactive zoom and pan
 * - Glowing borders in dark mode
 * - Responsive positioning
 */
export default function MiniMap() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className="relative rounded-xl overflow-hidden shadow-2xl"
      style={{
        boxShadow: isDark
          ? "0 10px 40px rgba(59, 130, 246, 0.2), 0 0 20px rgba(59, 130, 246, 0.1)"
          : "0 10px 25px rgba(0, 0, 0, 0.1)",
      }}
    >
      <ReactFlowMiniMap
        nodeColor={(node) => {
          // Color nodes based on type or content
          if (isDark) {
            return "#1e293b";
          }
          return "#f1f5f9";
        }}
        maskColor={
          isDark ? "rgba(0, 0, 0, 0.5)" : "rgba(255, 255, 255, 0.5)"
        }
        style={{
          backgroundColor: isDark ? "#0f172a" : "#f8fafc",
          border: isDark
            ? "2px solid rgba(59, 130, 246, 0.3)"
            : "2px solid rgba(59, 130, 246, 0.2)",
          borderRadius: "12px",
          width: "220px",
          height: "150px",
        }}
      />
    </div>
  );
}
