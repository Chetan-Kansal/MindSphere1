"use client";

import React, { useState } from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { NodeData } from "@/lib/types";
import { FaChevronDown, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";
import { analyzeContentType, getNodeIcon } from "@/lib/contentAdapter";

type ND = NodeData & {
  variant?: "output" | "purpose" | "safety" | "model" | "context";
  sections?: string[];
};

export default function NodeCardEnhanced({ id, data, isConnectable, selected }: NodeProps<ND>) {
  const { theme } = useTheme();
  const { title, content, expandNode, isLoading, variant = "model", sections } = data ?? {};
  const [showMore, setShowMore] = useState(false);

  // Analyze content type for smart styling
  const contentAnalysis = analyzeContentType(title || "");
  const nodeIcon = getNodeIcon(title || "", contentAnalysis);

  const paletteClass =
    variant === "output"
      ? "card-output"
      : variant === "purpose"
      ? "card-purpose"
      : variant === "safety"
      ? "card-safety"
      : "card-model";

  const onExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (expandNode && id) expandNode(id);
  };

  const onToggleMore = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMore(!showMore);
  };

  const references = [
    { title: "Learn More", url: "https://example.com" },
    { title: "Documentation", url: "https://docs.example.com" },
  ];

  // Split content into lines for better readability
  const contentLines = content ? content.split("\n").filter((l) => l.trim()) : [];
  // Show first line as summary, rest as details
  const summaryLine = contentLines.length > 0 ? contentLines[0] : "";
  const detailLines = contentLines.length > 1 ? contentLines.slice(1) : [];

  // Dark mode with enhanced colors and glow effects
  const isDark = theme === "dark";
  
  // Get accent color based on content type
  let accentColor = "#3b82f6"; // default blue
  let accentBg = "from-blue-900/40 to-blue-900/20";
  let accentBorder = "border-blue-500/60";
  let accentGlow = "0 0 20px rgba(59, 130, 246, 0.6)";
  let titleColor = "text-blue-300";
  let buttonColor = "text-cyan-300";

  if (contentAnalysis.isProcedural) {
    accentColor = "#f59e0b"; // amber
    accentBg = "from-amber-900/40 to-amber-900/20";
    accentBorder = "border-amber-500/60";
    accentGlow = "0 0 20px rgba(245, 158, 11, 0.6)";
    titleColor = "text-amber-300";
    buttonColor = "text-amber-300";
  } else if (contentAnalysis.isMath) {
    accentColor = "#8b5cf6"; // violet
    accentBg = "from-violet-900/40 to-violet-900/20";
    accentBorder = "border-violet-500/60";
    accentGlow = "0 0 20px rgba(139, 92, 246, 0.6)";
    titleColor = "text-violet-300";
    buttonColor = "text-violet-300";
  } else if (contentAnalysis.isConceptual) {
    accentColor = "#06b6d4"; // cyan
    accentBg = "from-cyan-900/40 to-cyan-900/20";
    accentBorder = "border-cyan-500/60";
    accentGlow = "0 0 20px rgba(6, 182, 212, 0.6)";
    titleColor = "text-cyan-300";
    buttonColor = "text-cyan-300";
  }

  // Note: Using inline styles for dynamic colors since Tailwind requires static class names
  const bgPaletteClass = "";
  const titleColorClass = "";
  const textColorClass = "";
  const bgBoxClass = "";
  const borderBoxClass = "";
  const buttonBgClass = "";
  const buttonTextClass = "";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.2, type: "spring", stiffness: 300 }}
      className={`${paletteClass} relative rounded-2xl border-2 shadow-lg p-5 w-96 hover:shadow-2xl transition-all duration-300 overflow-hidden node-card-enhanced ${
        selected ? `ring-2 ring-offset-2 ${isDark ? "ring-offset-slate-900" : "ring-offset-white"}` : ""
      }`}
      style={{
        borderColor: accentColor,
        boxShadow: isDark 
          ? `${accentGlow}, 0 10px 30px rgba(0,0,0,0.4)`
          : `0 10px 30px rgba(0,0,0,0.1)`,
        background: isDark 
          ? `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2))`
          : `linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.6))`
      }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        style={{
          width: 14,
          height: 14,
          background: accentColor,
          border: "3px solid white",
          boxShadow: `0 0 0 2px ${accentColor}40, 0 0 10px ${accentColor}60`,
        }}
      />

      {/* Header with Title and Expand Button */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex-1">
          <div className="flex items-start gap-2.5 mb-2">
            <div className="text-2xl flex-shrink-0">
              {nodeIcon}
            </div>
            <h3 
              className="text-lg font-bold leading-tight line-clamp-2 tracking-tight"
              style={{ color: accentColor }}
            >
              {title || "Untitled"}
            </h3>
          </div>
          <div className="h-1 w-16 rounded-full transition-all duration-300" 
            style={{backgroundImage: `linear-gradient(to right, ${accentColor}, ${accentColor}00)`}}
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.15, rotate: contentAnalysis.isProcedural ? 90 : 180 }}
          whileTap={{ scale: 0.95 }}
          onClick={onExpand}
          disabled={isLoading}
          className="flex-shrink-0 p-2.5 rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-50 backdrop-blur-sm"
          style={{
            backgroundColor: isDark ? `${accentColor}20` : `#3b82f620`,
            color: accentColor,
            border: `1px solid ${accentColor}40`,
            cursor: isLoading ? "not-allowed" : "pointer"
          }}
          title="Expand this node to see sub-steps"
        >
          {isLoading ? (
            <div className="animate-spin">⟳</div>
          ) : (
            <FaChevronDown size={16} />
          )}
        </motion.button>
      </div>

      {/* Enhanced Summary Section with Better Formatting */}
      <div 
        className="mb-4 rounded-xl p-3.5 border-2 backdrop-blur-sm"
        style={{
          backgroundColor: isDark ? "rgba(30, 41, 59, 0.4)" : "rgba(248, 250, 252, 0.6)",
          borderColor: isDark ? "rgba(71, 85, 105, 0.5)" : "rgba(191, 219, 254, 0.4)"
        }}
      >
        <div className="flex flex-col gap-2">
          {/* Main Summary Text */}
          <div className="flex items-start gap-2.5">
            <div className="flex-shrink-0 mt-1 p-1.5 rounded-lg" style={{backgroundColor: `${accentColor}20`}}>
              <FaArrowRight className="dark:opacity-80" size={12} style={{color: accentColor}} />
            </div>
            <div className="flex-1 min-w-0">
              <p 
                className="text-sm leading-relaxed font-semibold break-words"
                style={{ color: isDark ? "#e2e8f0" : "#1e293b" }}
              >
                {summaryLine || "No summary available"}
              </p>
            </div>
          </div>

          {/* Detailed Bullet Points Section */}
          {detailLines.length > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-700/40 dark:border-slate-700/40 space-y-1.5">
              {(showMore ? detailLines : detailLines.slice(0, 2)).map((line, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-2 text-xs"
                  style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                >
                  <span className="font-bold flex-shrink-0 mt-0.5" style={{color: accentColor}}>✓</span>
                  <span className="line-clamp-2 leading-snug font-medium">{line.trim()}</span>
                </motion.div>
              ))}
              
              {/* Expand/Collapse Button */}
              {detailLines.length > 2 && (
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onToggleMore}
                  className="mt-2.5 text-xs font-bold rounded-lg px-2.5 py-1.5 transition-all inline-block w-full text-center backdrop-blur-sm"
                  style={{
                    color: accentColor,
                    backgroundColor: `${accentColor}15`,
                    border: `1px solid ${accentColor}40`
                  }}
                >
                  {!showMore ? `📖 Show ${detailLines.length - 2} More Details` : "✕ Show Less"}
                </motion.button>
              )}
            </div>
          )}
        </div>
      </div>


      {/* Details Popup - References only */}
      <AnimatePresence>
        {showMore && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 rounded-xl shadow-2xl p-5 z-50 w-96 backdrop-blur-xl"
            style={{
              borderColor: accentColor,
              border: `2px solid ${accentColor}`,
              backgroundColor: isDark ? "rgba(15, 23, 42, 0.95)" : "rgba(255, 255, 255, 0.95)",
              boxShadow: `0 15px 40px rgba(0,0,0,0.3), 0 0 30px ${accentColor}40`
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -top-1 left-6 w-2 h-2 rounded-sm" style={{backgroundColor: accentColor}} />

            {/* References */}
            <div>
              <h4 
                className="font-bold text-sm mb-3 flex items-center gap-2"
                style={{color: accentColor}}
              >
                <span className="w-2 h-5 rounded-full" style={{backgroundColor: accentColor}} />
                Quick References
              </h4>
              <ul className="space-y-2">
                {references.map((ref, i) => (
                  <li key={i}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium underline flex items-center gap-2 p-2.5 rounded-lg transition-all"
                      style={{
                        color: accentColor,
                        backgroundColor: `${accentColor}10`
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = `${accentColor}20`)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = `${accentColor}10`)}
                    >
                      <FaExternalLinkAlt size={11} />
                      <span>{ref.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 text-center border-t border-slate-700/30 dark:border-slate-700/30 pt-3">
              <button
                onClick={onToggleMore}
                className="text-xs font-medium transition-colors"
                style={{
                  color: isDark ? "#cbd5e1" : "#64748b"
                }}
              >
                ✕ Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
        style={{
          width: 14,
          height: 14,
          background: accentColor,
          border: "3px solid white",
          boxShadow: `0 0 0 2px ${accentColor}40, 0 0 10px ${accentColor}60`,
        }}
      />
    </motion.div>
  );
}
