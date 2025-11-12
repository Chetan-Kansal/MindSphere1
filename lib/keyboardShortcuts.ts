import { useEffect, useRef } from "react";

export interface KeyboardShortcut {
  key: string; // Single key or combination: "Ctrl+S", "Cmd+Z", "Alt+Shift+E"
  description?: string;
  action: () => void;
  disabled?: boolean;
}

/**
 * Keyboard Shortcuts Manager Hook
 * Handles complex keyboard combinations and prevents conflicts
 * 
 * Features:
 * - Mac (Cmd) and Windows (Ctrl) aware
 * - Prevents browser default for common shortcuts
 * - Disables shortcuts in input/textarea
 * - Customizable key combinations
 * 
 * Common shortcuts:
 * - Ctrl+Z / Cmd+Z: Undo
 * - Ctrl+Shift+Z / Cmd+Shift+Z: Redo
 * - Ctrl+S / Cmd+S: Save/Export
 * - Ctrl+D / Cmd+D: Duplicate
 * - Delete: Delete node
 * - Ctrl+A / Cmd+A: Select all
 * - Escape: Deselect/Cancel
 */
export function useKeyboardShortcuts(shortcuts: KeyboardShortcut[]) {
  const shortcutsRef = useRef(shortcuts);

  useEffect(() => {
    shortcutsRef.current = shortcuts;
  }, [shortcuts]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Skip if typing in input/textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.contentEditable === "true"
      ) {
        return;
      }

      // Check each shortcut
      for (const shortcut of shortcutsRef.current) {
        if (shortcut.disabled) continue;

        if (matchesShortcut(e, shortcut.key)) {
          e.preventDefault();
          shortcut.action();
          break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return { shortcuts };
}

/**
 * Check if keyboard event matches shortcut key combination
 */
function matchesShortcut(e: KeyboardEvent, shortcutKey: string): boolean {
  const parts = shortcutKey.split("+");
  
  // Normalize modifier keys (handle Mac Cmd as Ctrl)
  const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform);
  
  for (const part of parts) {
    const trimmed = part.trim().toLowerCase();

    if (trimmed === "ctrl" && !(e.ctrlKey || (isMac && e.metaKey))) return false;
    if (trimmed === "cmd" && !e.metaKey) return false;
    if (trimmed === "alt" && !e.altKey) return false;
    if (trimmed === "shift" && !e.shiftKey) return false;

    // Check the actual key
    if (!["ctrl", "cmd", "alt", "shift"].includes(trimmed)) {
      if (e.key.toLowerCase() !== trimmed && e.code !== trimmed) {
        return false;
      }
    }
  }

  return true;
}

/**
 * Default keyboard shortcuts for diagram editing
 */
export const DEFAULT_SHORTCUTS: KeyboardShortcut[] = [
  {
    key: "Ctrl+Z",
    description: "Undo last action",
    action: () => console.log("Undo"),
  },
  {
    key: "Ctrl+Shift+Z",
    description: "Redo last action",
    action: () => console.log("Redo"),
  },
  {
    key: "Ctrl+S",
    description: "Save/Export flowchart",
    action: () => console.log("Save"),
  },
  {
    key: "Ctrl+D",
    description: "Duplicate selected node",
    action: () => console.log("Duplicate"),
  },
  {
    key: "Delete",
    description: "Delete selected node",
    action: () => console.log("Delete"),
  },
  {
    key: "Ctrl+A",
    description: "Select all nodes",
    action: () => console.log("Select All"),
  },
  {
    key: "Escape",
    description: "Deselect all",
    action: () => console.log("Deselect"),
  },
  {
    key: "Ctrl+Plus",
    description: "Zoom in",
    action: () => console.log("Zoom In"),
  },
  {
    key: "Ctrl+Minus",
    description: "Zoom out",
    action: () => console.log("Zoom Out"),
  },
  {
    key: "Ctrl+0",
    description: "Reset zoom to 100%",
    action: () => console.log("Reset Zoom"),
  },
  {
    key: "F",
    description: "Fit view to all nodes",
    action: () => console.log("Fit View"),
  },
];

/**
 * Hook for displaying keyboard shortcuts help
 */
export function useKeyboardShortcutsHelp(shortcuts: KeyboardShortcut[]) {
  const formatShortcuts = () => {
    return shortcuts
      .filter((s) => !s.disabled && s.description)
      .map((s) => `${s.key}: ${s.description}`)
      .join("\n");
  };

  const showHelp = () => {
    const text = formatShortcuts();
    console.log("Keyboard Shortcuts:\n" + text);
  };

  return { formatShortcuts, showHelp };
}

/**
 * Keyboard Shortcuts Reference Component (for UI)
 * Shows available shortcuts in a modal or sidebar
 */
export function formatShortcutsForDisplay(
  shortcuts: KeyboardShortcut[]
): Array<{ key: string; description: string }> {
  return shortcuts
    .filter((s) => !s.disabled && s.description)
    .map((s) => ({
      key: s.key,
      description: s.description || "",
    }));
}

/**
 * Detect OS for displaying correct modifier key
 */
export function getModifierKeyLabel(): "Ctrl" | "Cmd" {
  const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform);
  return isMac ? "Cmd" : "Ctrl";
}

/**
 * Convert shortcut string to platform-specific format
 */
export function platformShortcut(shortcut: string): string {
  const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform);

  if (isMac) {
    return shortcut.replace(/Ctrl/g, "Cmd");
  }

  return shortcut;
}

/**
 * Common keyboard event patterns
 */
export const KEY_PATTERNS = {
  UNDO: "Ctrl+Z",
  REDO: "Ctrl+Shift+Z",
  SAVE: "Ctrl+S",
  DELETE: "Delete",
  SELECT_ALL: "Ctrl+A",
  ESCAPE: "Escape",
  DUPLICATE: "Ctrl+D",
  ZOOM_IN: "Ctrl+Plus",
  ZOOM_OUT: "Ctrl+Minus",
  ZOOM_RESET: "Ctrl+0",
  FIT_VIEW: "F",
  COPY: "Ctrl+C",
  PASTE: "Ctrl+V",
  CUT: "Ctrl+X",
} as const;
