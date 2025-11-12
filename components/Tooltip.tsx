"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";

interface TooltipProps {
  content: string;
  position?: "top" | "bottom" | "left" | "right";
  children: React.ReactNode;
  maxWidth?: number;
  delay?: number;
}

/**
 * Enhanced Tooltip Component
 * Provides rich, accessible tooltips for nodes, edges, and controls
 * Features:
 * - Keyboard accessible
 * - Theme-aware styling
 * - Animated entrance/exit
 * - Configurable positioning
 * - Max width for long content
 */
export default function Tooltip({
  content,
  position = "top",
  children,
  maxWidth = 250,
  delay = 200,
}: TooltipProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [isVisible, setIsVisible] = React.useState(false);

  const positionStyles: Record<string, React.CSSProperties> = {
    top: { bottom: "100%", left: "50%", transform: "translateX(-50%)" },
    bottom: { top: "100%", left: "50%", transform: "translateX(-50%)" },
    left: { right: "100%", top: "50%", transform: "translateY(-50%)" },
    right: { left: "100%", top: "50%", transform: "translateY(-50%)" },
  };

  return (
    <div className="relative inline-block group">
      <div
        onMouseEnter={() => setTimeout(() => setIsVisible(true), delay)}
        onMouseLeave={() => setIsVisible(false)}
        onFocus={() => setIsVisible(true)}
        onBlur={() => setIsVisible(false)}
        role="tooltip"
        aria-label={content}
      >
        {children}
      </div>

      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.15 }}
          className="absolute z-50 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap pointer-events-none"
          style={{
            ...positionStyles[position],
            backgroundColor: isDark ? "#1e293b" : "#ffffff",
            color: isDark ? "#e2e8f0" : "#0f172a",
            border: isDark ? "1px solid rgba(59, 130, 246, 0.3)" : "1px solid rgba(59, 130, 246, 0.2)",
            boxShadow: isDark
              ? "0 10px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(59, 130, 246, 0.1)"
              : "0 10px 25px rgba(0, 0, 0, 0.1)",
            maxWidth: `${maxWidth}px`,
            overflow: "hidden",
            textOverflow: "ellipsis",
            backdropFilter: "blur(10px)",
          }}
        >
          {content}
          {/* Arrow pointer */}
          <div
            className="absolute w-2 h-2 transform rotate-45"
            style={{
              backgroundColor: isDark ? "#1e293b" : "#ffffff",
              border: isDark ? "1px solid rgba(59, 130, 246, 0.3)" : "1px solid rgba(59, 130, 246, 0.2)",
              ...(position === "top" && { bottom: "-5px", left: "50%", marginLeft: "-4px" }),
              ...(position === "bottom" && { top: "-5px", left: "50%", marginLeft: "-4px" }),
              ...(position === "left" && { right: "-5px", top: "50%", marginTop: "-4px" }),
              ...(position === "right" && { left: "-5px", top: "50%", marginTop: "-4px" }),
            }}
          />
        </motion.div>
      )}
    </div>
  );
}
