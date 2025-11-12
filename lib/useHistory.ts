import { useCallback, useState } from "react";

interface HistoryState<T> {
  past: T[];
  present: T;
  future: T[];
}

interface UseHistoryReturn<T> {
  state: T;
  setState: (newState: T) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  clearHistory: () => void;
  history: HistoryState<T>;
}

/**
 * useHistory Hook
 * Manages undo/redo functionality for any state
 * 
 * Features:
 * - Unlimited undo/redo (configurable max depth)
 * - Type-safe with generics
 * - Efficient state management
 * - Can be used with any data structure
 * 
 * @param initialState - Initial state value
 * @param maxHistory - Maximum number of states to keep (default: 50)
 * @returns Object with state, setState, undo, redo, and status flags
 * 
 * Example:
 * const { state, setState, undo, redo, canUndo, canRedo } = useHistory(initialGraph);
 */
export function useHistory<T>(
  initialState: T,
  maxHistory: number = 50
): UseHistoryReturn<T> {
  const [history, setHistory] = useState<HistoryState<T>>({
    past: [],
    present: initialState,
    future: [],
  });

  // Update state and add to history
  const setState = useCallback((newState: T) => {
    setHistory((prev) => {
      // Create new past array, limiting to maxHistory
      const newPast = [...prev.past, prev.present];
      if (newPast.length > maxHistory) {
        newPast.shift();
      }

      return {
        past: newPast,
        present: newState,
        future: [], // Clear future when new action taken
      };
    });
  }, [maxHistory]);

  // Undo to previous state
  const undo = useCallback(() => {
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;

      const newPast = [...prev.past];
      const newPresent = newPast.pop()!;

      return {
        past: newPast,
        present: newPresent,
        future: [prev.present, ...prev.future],
      };
    });
  }, []);

  // Redo to next state
  const redo = useCallback(() => {
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;

      const newFuture = [...prev.future];
      const newPresent = newFuture.shift()!;

      return {
        past: [...prev.past, prev.present],
        present: newPresent,
        future: newFuture,
      };
    });
  }, []);

  // Clear history but keep present state
  const clearHistory = useCallback(() => {
    setHistory((prev) => ({
      past: [],
      present: prev.present,
      future: [],
    }));
  }, []);

  return {
    state: history.present,
    setState,
    undo,
    redo,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    clearHistory,
    history,
  };
}

/**
 * useUndoRedo Hook (Alternative API)
 * Simpler hook for basic undo/redo without history visibility
 */
export function useUndoRedo<T>(
  initialState: T,
  maxHistory: number = 50
) {
  const history = useHistory(initialState, maxHistory);

  return {
    state: history.state,
    setState: history.setState,
    undo: history.undo,
    redo: history.redo,
    canUndo: history.canUndo,
    canRedo: history.canRedo,
  };
}

/**
 * Keyboard shortcuts helper
 * Attach to document to enable Ctrl+Z / Ctrl+Shift+Z
 */
export function useKeyboardHistory(undo: () => void, redo: () => void) {
  useState(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Z (or Cmd+Z on Mac)
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      // Ctrl+Shift+Z (or Cmd+Shift+Z on Mac)
      if ((e.ctrlKey || e.metaKey) && (e.key === "z" || e.key === "y") && e.shiftKey) {
        e.preventDefault();
        redo();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  });
}
