"use client";

import React, { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import FlowCanvas from "@/components/FlowCanvas";
import LoadingFlowchart from "@/components/LoadingFlowchart";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function Page() {
  const [prompt, setPrompt] = useState("");
  const [context, setContext] = useState("");
  const [graph, setGraph] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // Mark as mounted after hydration to prevent SSR/CSR mismatches
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const generate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGraph(null);
    try {
      const { data } = await axios.post("/api/generate", { prompt });
      setGraph(data);
      setContext(prompt);
    } catch (e: any) {
      setError(e?.response?.data?.error || e.message);
    } finally {
      setLoading(false);
    }
  };

  const createNew = () => {
    setGraph(null);
    setPrompt("");
    setContext("");
    setError(null);
  };

  const isFlowchartMode = graph || loading;

  // Return minimal structure during SSR to avoid hydration mismatch
  // Animated content only renders after client hydration completes
  if (!mounted) {
    return (
      <div className="h-full flex flex-col relative bg-white dark:bg-black">
        {/* Server-rendered placeholder—minimal content to avoid hydration mismatch */}
        <div className="flex-1 overflow-hidden flex items-center justify-center text-slate-400">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col relative">
      {/* Header - Hide when flowchart is shown */}
      <AnimatePresence>
        {!isFlowchartMode && (
          <motion.div
            initial={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0 overflow-hidden"
          >
            <div className="relative">
              {/* Theme Switcher in top-right */}
              <div className="absolute top-6 right-6 z-10">
                <ThemeSwitcher />
              </div>

              <div className="bg-white/80 dark:bg-slate-950/60 backdrop-blur-md rounded-3xl shadow-xl p-4 md:p-8 border border-slate-200 dark:border-slate-800 m-4 dark:shadow-2xl dark:shadow-black/50">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-600 to-purple-800 dark:from-violet-400 dark:to-pink-300 bg-clip-text text-transparent">
                  MindSphere
                </h1>
                <p className="mt-3 text-slate-600 dark:text-slate-300 text-lg">
                  Turn a topic into an interactive, expandable mind map and flowchart.
                </p>
              </div>
            </div>

            {/* Input Form */}
            <motion.form
              onSubmit={generate}
              className="flex gap-3 flex-shrink-0 px-4 pb-4"
            >
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter a prompt to generate a mind map..."
                className="flex-1 px-5 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white dark:placeholder-slate-500 transition-all duration-200"
                disabled={loading}
              />
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-cyan-600 text-white rounded-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800 dark:hover:from-blue-600 dark:hover:to-cyan-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                disabled={loading}
              >
                {loading ? "Generating..." : "Generate"}
              </button>
            </motion.form>

            {/* Error Display */}
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mx-4 p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg text-red-800 dark:text-red-200"
              >
                {error}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        {/* Loading Animation */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            id="flow-wrapper"
            className="w-full h-full"
          >
            <LoadingFlowchart prompt={prompt} />
          </motion.div>
        )}

        {/* Flow Canvas */}
        {graph && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            id="flow-wrapper"
            className="w-full h-full"
          >
            <FlowCanvas
              graph={graph}
              context={context}
              onGraphChange={setGraph}
            />
          </motion.div>
        )}

        {/* Empty State */}
        {!graph && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center h-full text-slate-400"
          >
            <p>Enter a prompt and click Generate to start</p>
          </motion.div>
        )}
      </div>

      {/* Minimalist Apple-style floating bar - Single line */}
      <AnimatePresence>
        {isFlowchartMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
          >
            <div className="bg-white/95 dark:bg-black/80 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-full shadow-2xl dark:shadow-black/60 px-6 py-4 flex items-center gap-5">
              {/* Input */}
              <form onSubmit={generate} className="flex items-center gap-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Regenerate..."
                  className="bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none w-40 transition-colors"
                  disabled={loading}
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-cyan-600 hover:from-blue-700 hover:to-blue-800 dark:hover:from-blue-600 dark:hover:to-cyan-700 text-white text-sm rounded-full transition-all disabled:opacity-50 font-semibold"
                  disabled={loading}
                >
                  {loading ? "..." : "Regenerate"}
                </button>
              </form>

              {/* Divider */}
              <div className="w-px h-8 bg-gradient-to-b from-slate-300/30 to-slate-300/10 dark:from-slate-600/50 dark:to-slate-700/20" />

              {/* Theme Switcher */}
              <ThemeSwitcher />

              {/* Divider */}
              <div className="w-px h-8 bg-gradient-to-b from-slate-300/30 to-slate-300/10 dark:from-slate-600/50 dark:to-slate-700/20" />

              {/* Action buttons */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={createNew}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-sm font-medium transition-colors"
              >
                ← Back
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={createNew}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-cyan-600 hover:from-blue-700 hover:to-blue-800 dark:hover:from-blue-600 dark:hover:to-cyan-700 text-white text-sm rounded-full transition-all font-semibold shadow-lg hover:shadow-xl"
              >
                + New
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Padding for floating bar */}
      {isFlowchartMode && <div className="h-24 flex-shrink-0" />}
    </div>
  );
}
