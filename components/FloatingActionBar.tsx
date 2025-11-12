"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";
import Tooltip from "./Tooltip";
import {
  FaPlus,
  FaMinus,
  FaExpand,
  FaCompress,
  FaRedo,
  FaUndo,
  FaHome,
  FaDownload,
  FaShare,
} from "react-icons/fa";

interface FloatingActionBarProps {
  onAddNode?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onFitView?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onExport?: () => void;
  onShare?: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
  position?: "bottom-right" | "bottom-left" | "bottom-center";
}

/**
 * Floating Action Bar Component
 * Provides quick access to most-used controls
 * Features:
 * - Compact, organized layout
 * - Theme-aware styling
 * - Keyboard accessible
 * - Tooltips for all actions
 * - Responsive positioning
 */
export default function FloatingActionBar({
  onAddNode,
  onZoomIn,
  onZoomOut,
  onFitView,
  onUndo,
  onRedo,
  onExport,
  onShare,
  canUndo = true,
  canRedo = true,
  position = "bottom-right",
}: FloatingActionBarProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const positionClasses = {
    "bottom-right": "bottom-8 right-8",
    "bottom-left": "bottom-8 left-8",
    "bottom-center": "bottom-8 left-1/2 transform -translate-x-1/2",
  };

  const actions = [
    {
      icon: FaZoomIn,
      label: "Zoom In",
      onClick: onZoomIn,
      key: "zoomin",
    },
    { icon: FaMinus, label: "Zoom Out", onClick: onZoomOut, key: "zoomout" },
    { icon: FaHome, label: "Fit View", onClick: onFitView, key: "fit" },
    {
      icon: FaUndo,
      label: "Undo",
      onClick: onUndo,
      disabled: !canUndo,
      key: "undo",
    },
    {
      icon: FaRedo,
      label: "Redo",
      onClick: onRedo,
      disabled: !canRedo,
      key: "redo",
    },
    { icon: FaDownload, label: "Export", onClick: onExport, key: "export" },
    { icon: FaShare, label: "Share", onClick: onShare, key: "share" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`fixed ${positionClasses[position]} z-40 pointer-events-auto`}
    >
      <div
        className="rounded-2xl shadow-2xl backdrop-blur-xl p-3 flex items-center gap-2 flex-wrap max-w-xs"
        style={{
          backgroundColor: isDark ? "rgba(15, 23, 42, 0.85)" : "rgba(255, 255, 255, 0.85)",
          border: isDark
            ? "1px solid rgba(59, 130, 246, 0.2)"
            : "1px solid rgba(59, 130, 246, 0.15)",
          boxShadow: isDark
            ? "0 10px 40px rgba(59, 130, 246, 0.1)"
            : "0 10px 25px rgba(0, 0, 0, 0.1)",
        }}
      >
        {actions.map(({ icon: Icon, label, onClick, disabled, key }) => (
          <Tooltip key={key} content={label} position="top" delay={100}>
            <motion.button
              whileHover={{ scale: disabled ? 1 : 1.15 }}
              whileTap={{ scale: disabled ? 1 : 0.95 }}
              onClick={onClick}
              disabled={disabled}
              className="p-2.5 rounded-lg transition-all"
              style={{
                backgroundColor: disabled
                  ? isDark
                    ? "rgba(100, 116, 139, 0.2)"
                    : "rgba(200, 200, 200, 0.2)"
                  : isDark
                  ? "rgba(59, 130, 246, 0.2)"
                  : "rgba(59, 130, 246, 0.1)",
                color: disabled
                  ? isDark
                    ? "#64748b"
                    : "#cbd5e1"
                  : isDark
                  ? "#60a5fa"
                  : "#3b82f6",
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.5 : 1,
              }}
              title={label}
            >
              <Icon size={18} />
            </motion.button>
          </Tooltip>
        ))}
      </div>
    </motion.div>
  );
}

// Icon aliases for convenience
const FaZoomIn = FaExpand;
