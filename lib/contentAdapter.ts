"use client";

/**
 * Smart Content Adapter
 * Detects input type and applies appropriate display strategy
 */

export type InputType = "conceptual" | "procedural" | "math" | "general";
export type DisplayMode = "concept-web" | "step-by-step" | "formula" | "definition" | "mixed";

interface ContentAnalysis {
  inputType: InputType;
  displayMode: DisplayMode;
  isProcedural: boolean;
  isMath: boolean;
  isConceptual: boolean;
  suggestedLayout: "hierarchical" | "linear" | "circular" | "grid";
  emphasis: "definition" | "steps" | "formula" | "explanation";
}

// Keywords to identify input types
const PROCEDURAL_KEYWORDS = [
  "how to", "how do i", "steps to", "process of", "make", "build", "create",
  "cook", "prepare", "assemble", "install", "setup", "configure", "perform",
  "execute", "run", "start", "begin", "do", "accomplish", "complete"
];

const MATH_KEYWORDS = [
  "formula", "equation", "calculate", "solve", "quadratic", "derivative",
  "integral", "theorem", "proof", "coefficient", "variable", "function",
  "matrix", "vector", "polynomial", "logarithm", "trigonometric", "calculus"
];

const CONCEPTUAL_KEYWORDS = [
  "what is", "explain", "understand", "concept of", "meaning", "definition",
  "theory", "principle", "gravity", "physics", "biology", "chemistry",
  "philosophy", "history", "culture", "art", "literature"
];

/**
 * Analyzes the user's input prompt to determine content type and optimal display
 */
export function analyzeContentType(prompt: string): ContentAnalysis {
  const lowerPrompt = prompt.toLowerCase().trim();

  // Count keyword matches
  const proceduralMatches = PROCEDURAL_KEYWORDS.filter(k => lowerPrompt.includes(k)).length;
  const mathMatches = MATH_KEYWORDS.filter(k => lowerPrompt.includes(k)).length;
  const conceptualMatches = CONCEPTUAL_KEYWORDS.filter(k => lowerPrompt.includes(k)).length;

  // Determine primary type
  let inputType: InputType = "general";
  let emphasis: ContentAnalysis["emphasis"] = "explanation";

  if (mathMatches > 0 && mathMatches >= proceduralMatches) {
    inputType = "math";
    emphasis = "formula";
  } else if (proceduralMatches > 0 && proceduralMatches >= conceptualMatches) {
    inputType = "procedural";
    emphasis = "steps";
  } else if (conceptualMatches > 0) {
    inputType = "conceptual";
    emphasis = "definition";
  }

  // Determine display mode based on type
  let displayMode: DisplayMode;
  let suggestedLayout: ContentAnalysis["suggestedLayout"];

  switch (inputType) {
    case "procedural":
      displayMode = "step-by-step";
      suggestedLayout = "linear";
      break;
    case "math":
      displayMode = "formula";
      suggestedLayout = "hierarchical";
      break;
    case "conceptual":
      displayMode = "concept-web";
      suggestedLayout = "circular";
      break;
    default:
      displayMode = "mixed";
      suggestedLayout = "hierarchical";
  }

  return {
    inputType,
    displayMode,
    isProcedural: inputType === "procedural",
    isMath: inputType === "math",
    isConceptual: inputType === "conceptual",
    suggestedLayout,
    emphasis,
  };
}

/**
 * Generates node-specific hints based on content type
 */
export function getNodeHints(contentType: ContentAnalysis) {
  const hints = {
    conceptual: {
      icon: "🧠",
      prefix: "Concept:",
      style: "definition",
      color: "#06b6d4" // cyan
    },
    procedural: {
      icon: "📋",
      prefix: "Step",
      style: "numbered",
      color: "#f59e0b" // amber
    },
    math: {
      icon: "∑",
      prefix: "Formula:",
      style: "formula",
      color: "#8b5cf6" // violet
    },
    general: {
      icon: "💡",
      prefix: "Info:",
      style: "info",
      color: "#3b82f6" // blue
    }
  };

  return hints[contentType.inputType] || hints.general;
}

/**
 * Provides formatting suggestions for node content based on type
 */
export function formatNodeContent(
  title: string,
  summary: string,
  details: string,
  contentType: ContentAnalysis
) {
  const hints = getNodeHints(contentType);

  // For procedural, ensure step numbers are prominent
  if (contentType.isProcedural) {
    return {
      title: `${hints.icon} ${title}`,
      summary: summary,
      details: details.split("\n").map((d, i) => `• ${d.trim()}`).join("\n"),
      emphasis: "title"
    };
  }

  // For math, highlight formulas
  if (contentType.isMath) {
    return {
      title: `${hints.icon} ${title}`,
      summary: summary,
      details: details, // Keep formulas as-is
      emphasis: "details"
    };
  }

  // For conceptual, focus on clarity
  if (contentType.isConceptual) {
    return {
      title: `${hints.icon} ${title}`,
      summary: summary,
      details: details,
      emphasis: "summary"
    };
  }

  return {
    title: `${hints.icon} ${title}`,
    summary: summary,
    details: details,
    emphasis: "all"
  };
}

/**
 * Suggests accent color based on content type
 */
export function suggestAccentColor(contentType: ContentAnalysis): string {
  const colors: Record<InputType, string> = {
    procedural: "#f59e0b", // amber
    math: "#8b5cf6",       // violet
    conceptual: "#06b6d4", // cyan
    general: "#3b82f6"     // blue
  };

  return colors[contentType.inputType];
}

/**
 * Provides emoji/icon suggestions for different node types
 */
export function getNodeIcon(nodeTitle: string, contentType: ContentAnalysis): string {
  const title = nodeTitle.toLowerCase();

  // Procedural steps
  if (contentType.isProcedural) {
    if (title.includes("start") || title.includes("begin")) return "🎬";
    if (title.includes("end") || title.includes("finish")) return "✅";
    if (title.includes("prepare") || title.includes("gather")) return "📦";
    if (title.includes("mix") || title.includes("combine")) return "🥣";
    if (title.includes("heat") || title.includes("cook")) return "🔥";
    if (title.includes("time") || title.includes("wait")) return "⏱️";
    if (title.includes("serve") || title.includes("result")) return "🍽️";
    return "📍";
  }

  // Math concepts
  if (contentType.isMath) {
    if (title.includes("formula")) return "∑";
    if (title.includes("solution")) return "✓";
    if (title.includes("example")) return "📝";
    if (title.includes("step")) return "→";
    return "∑";
  }

  // General concepts
  if (title.includes("definition")) return "📖";
  if (title.includes("importance")) return "⭐";
  if (title.includes("application")) return "🎯";
  if (title.includes("history")) return "📚";
  if (title.includes("example")) return "💡";

  return "✨";
}
