"use client";

import React from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { NodeData } from "@/lib/types";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";

/**
 * Enhanced Funnel Node with better styling
 */
export default function FunnelNode({ id, data, isConnectable }: NodeProps<NodeData>) {
  const { theme } = useTheme();
  const { title, content } = data ?? {};

  const bgClass = theme === "dark"
    ? "bg-gradient-to-br from-amber-900/60 to-orange-900/50 border-amber-700/60"
    : "bg-gradient-to-br from-amber-50 to-orange-50 border-amber-300";
  
  const titleClass = theme === "dark" ? "text-slate-100" : "text-slate-900";
  const contentClass = theme === "dark" ? "text-slate-300" : "text-slate-700";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`${bgClass} border-2 rounded-lg p-4 w-64 shadow-lg hover:shadow-xl transition-all`}
      style={{
        clipPath: "polygon(0 0, 100% 0, 85% 100%, 15% 100%)",
      }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <Handle type="target" position={Position.Left} isConnectable={isConnectable} />
      <div className="text-center">
        <h3 className={`font-bold text-sm mb-2 ${titleClass}`}>{title || "Funnel"}</h3>
        <p className={`text-xs ${contentClass}`}>{content || ""}</p>
      </div>
      <Handle type="source" position={Position.Right} isConnectable={isConnectable} />
    </motion.div>
  );
}
