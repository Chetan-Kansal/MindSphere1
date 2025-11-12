"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "@/lib/ThemeContext";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="relative w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-400 dark:from-slate-800 dark:to-slate-900 border-2 border-yellow-400 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group overflow-hidden"
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent dark:via-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Icon container with smooth transitions */}
      <div className="relative z-10 flex items-center justify-center">
        {theme === "light" ? (
          <motion.div
            key="sun"
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 180, opacity: 0 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
          >
            <FiSun size={24} className="text-yellow-600 dark:text-yellow-300" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 180, opacity: 0 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
          >
            <FiMoon size={24} className="text-slate-300" />
          </motion.div>
        )}
      </div>

      {/* Glowing effect on hover */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400/20 to-yellow-500/20 dark:from-slate-700/30 dark:to-slate-800/30 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
    </motion.button>
  );
}
