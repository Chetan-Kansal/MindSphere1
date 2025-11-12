"use client";

import React from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { NodeData } from "@/lib/types";
import { FaVolumeUp } from "react-icons/fa";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";

/**
 * Enhanced Speaker / TTS node
 */
export default function SpeakerNode({ id, data, isConnectable }: NodeProps<NodeData>) {
  const { theme } = useTheme();
  const { title, content } = data ?? {};

  const bgClass = theme === "dark"
    ? "bg-gradient-to-br from-purple-900/60 to-pink-900/50 border-purple-700/60"
    : "bg-gradient-to-br from-purple-50 to-pink-50 border-purple-300";
  
  const titleClass = theme === "dark" ? "text-slate-100" : "text-slate-900";
  const contentClass = theme === "dark" ? "text-slate-300" : "text-slate-700";
  const buttonBgClass = theme === "dark"
    ? "bg-purple-900/60 hover:bg-purple-800/70"
    : "bg-purple-200 hover:bg-purple-300";
  const buttonTextClass = theme === "dark" ? "text-purple-300" : "text-purple-700";

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(`${title}. ${content}`);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`${bgClass} border-2 rounded-xl p-4 w-72 shadow-lg hover:shadow-xl transition-all`}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <Handle type="target" position={Position.Left} isConnectable={isConnectable} />
      <div className="flex items-start gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSpeak}
          className={`flex-shrink-0 p-3 rounded-lg ${buttonBgClass} ${buttonTextClass} transition-colors`}
        >
          <FaVolumeUp size={18} />
        </motion.button>
        <div className="flex-1">
          <h3 className={`font-bold text-sm ${titleClass}`}>{title || "Audio"}</h3>
          <p className={`text-xs mt-1 ${contentClass}`}>{content || ""}</p>
        </div>
      </div>
      <Handle type="source" position={Position.Right} isConnectable={isConnectable} />
    </motion.div>
  );
}
