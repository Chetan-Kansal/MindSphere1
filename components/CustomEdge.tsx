"use client";

import React, { useState } from "react";
import {
  EdgeProps,
  getSmoothStepPath,
  MarkerType,
  EdgeLabelRenderer,
} from "reactflow";
import { motion } from "framer-motion";

const CREATIVE_LABELS = [
  { prefix: "Start", color: "#3b82f6" },
  { prefix: "Then", color: "#8b5cf6" },
  { prefix: "Next", color: "#10b981" },
  { prefix: "Continue", color: "#f87171" },
  { prefix: "Proceed", color: "#06b6d4" },
  { prefix: "Follow", color: "#f59e0b" },
  { prefix: "Process", color: "#a78bfa" },
  { prefix: "Execute", color: "#00f0ff" },
  { prefix: "Perform", color: "#60a5fa" },
  { prefix: "Complete", color: "#818cf8" },
  { prefix: "Finalize", color: "#2dd4bf" },
  { prefix: "Finish", color: "#f472b6" }
];

export default function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 30,
  });

  const [isHovered, setIsHovered] = useState(false);

  // Dynamic labeling: use varied labels based on edge index
  const edgeIndex = parseInt(data?.index ?? "0") || 0;
  const labelObj = CREATIVE_LABELS[edgeIndex % CREATIVE_LABELS.length];
  const dynamicLabel = labelObj.prefix;
  const labelColor = labelObj.color;

  // Neon glow effects - stronger in dark mode
  const glowColor = labelColor;
  const glowIntensity = isHovered || selected ? "drop-shadow(0 0 20px rgba(${hexToRgb(glowColor)}, 0.8))" : "drop-shadow(0 0 8px rgba(${hexToRgb(glowColor)}, 0.4))";

  return (
    <>
      {/* Main animated edge path with neon glow */}
      <motion.path
        d={edgePath}
        fill="none"
        stroke={labelColor}
        strokeWidth={selected ? 7 : isHovered ? 6.5 : 6}
        strokeLinecap="round"
        strokeLinejoin="round"
        markerEnd={MarkerType.ArrowClosed}
        className={`transition-all duration-200 ${isHovered || selected ? "filter" : ""}`}
        filter={`drop-shadow(0 0 ${isHovered || selected ? "20" : "12"}px ${labelColor}80)`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          animation: isHovered || selected ? "edgeNeonPulse 1.5s ease-in-out infinite" : "edgeGlowSoft 3s ease-in-out infinite",
          cursor: "pointer",
        }}
      />

      {/* Animated dash pattern for flow effect with neon glow */}
      <path
        d={edgePath}
        fill="none"
        stroke={`url(#edgeGradient-${id})`}
        strokeWidth={isHovered || selected ? 5 : 4.5}
        strokeDasharray="15,7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-dash opacity-80"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          pointerEvents: "stroke",
          cursor: "pointer",
          filter: `drop-shadow(0 0 ${isHovered || selected ? "15" : "8"}px ${labelColor}40)`,
        }}
      />

      {/* Secondary glow layer for enhanced neon effect */}
      <path
        d={edgePath}
        fill="none"
        stroke={labelColor}
        strokeWidth={isHovered || selected ? 10 : 8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-10 blur-sm"
        style={{
          pointerEvents: "none",
        }}
      />

      {/* SVG Gradient Definition */}
      <defs>
        <linearGradient id={`edgeGradient-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={labelColor} stopOpacity="0.95" />
          <stop offset="100%" stopColor={labelColor} stopOpacity="0.75" />
        </linearGradient>
        <filter id={`edgeGlow-${id}`}>
          <feGaussianBlur stdDeviation={isHovered || selected ? "4" : "2"} result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Enhanced Label with neon styling */}
      <EdgeLabelRenderer>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isHovered || selected ? 1 : 0.85, scale: 1 }}
          transition={{ duration: 0.2 }}
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: "auto",
            zIndex: selected ? 50 : 40,
          }}
          className="transition-all duration-200"
        >
          <motion.div
            whileHover={{ scale: 1.15, rotate: 0 }}
            style={{
              backgroundColor: isHovered || selected ? labelColor : "rgba(255, 255, 255, 0.1)",
              color: labelColor,
              borderColor: labelColor,
              backdropFilter: "blur(10px)",
              boxShadow: isHovered || selected 
                ? `0 0 30px ${labelColor}80, 0 0 60px ${labelColor}40, inset 0 0 20px ${labelColor}30`
                : `0 0 15px ${labelColor}40, inset 0 0 10px ${labelColor}20`,
            }}
            className="px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer border-2 backdrop-blur-md"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <span className="flex items-center gap-2">
              <span 
                className="w-2 h-2 rounded-full animate-pulse"
                style={{
                  backgroundColor: labelColor,
                  boxShadow: `0 0 8px ${labelColor}80`
                }}
              />
              {dynamicLabel}
            </span>
          </motion.div>
        </motion.div>
      </EdgeLabelRenderer>

      <style>{`
        @keyframes edgeNeonPulse {
          0%, 100% {
            filter: drop-shadow(0 0 12px ${labelColor}60);
            stroke-width: 6.5px;
          }
          50% {
            filter: drop-shadow(0 0 25px ${labelColor}90);
            stroke-width: 7px;
          }
        }
        
        @keyframes edgeGlowSoft {
          0%, 100% {
            filter: drop-shadow(0 0 10px ${labelColor}40);
          }
          50% {
            filter: drop-shadow(0 0 15px ${labelColor}60);
          }
        }
        
        @keyframes dash {
          to {
            stroke-dashoffset: -22;
          }
        }
        
        .animate-dash {
          animation: dash 30s linear infinite;
        }
      `}</style>
    </>
  );
} 