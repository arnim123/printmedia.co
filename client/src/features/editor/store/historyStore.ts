// ============================================================
// PrintCraft Studio — History Store (Undo/Redo)
// Snapshot-based history with configurable depth
// ============================================================

import { create } from 'zustand';
import type { Page } from '@shared/types/design.types';
import { useEditorStore } from './editorStore';

interface HistoryEntry {
  pages: Page[];
  activePageIndex: number;
  timestamp: number;
}

interface HistoryState {
  past: HistoryEntry[];
  future: HistoryEntry[];
  maxHistory: number;
  isPaused: boolean;

  // Actions
  pushState: () => void;
  undo: () => void;
  redo: () => void;
  clear: () => void;
  pause: () => void;
  resume: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

function snapshot(): HistoryEntry {
  const { pages, activePageIndex } = useEditorStore.getState();
  return {
    pages: JSON.parse(JSON.stringify(pages)),
    activePageIndex,
    timestamp: Date.now(),
  };
}

function restore(entry: HistoryEntry) {
  const editor = useEditorStore.getState();
  editor.loadDesign(
    JSON.parse(JSON.stringify(entry.pages)),
    editor.productType,
    editor.productSizeId
  );
}

export const useHistoryStore = create<HistoryState>()((set, get) => ({
  past: [],
  future: [],
  maxHistory: 50,
  isPaused: false,

  pushState: () => {
    if (get().isPaused) return;
    const entry = snapshot();
    set(state => ({
      past: [...state.past.slice(-state.maxHistory), entry],
      future: [],
    }));
  },

  undo: () => {
    const { past } = get();
    if (past.length === 0) return;

    const currentSnapshot = snapshot();
    const previous = past[past.length - 1];

    set(state => ({
      past: state.past.slice(0, -1),
      future: [currentSnapshot, ...state.future],
    }));

    restore(previous);
  },

  redo: () => {
    const { future } = get();
    if (future.length === 0) return;

    const currentSnapshot = snapshot();
    const next = future[0];

    set(state => ({
      past: [...state.past, currentSnapshot],
      future: state.future.slice(1),
    }));

    restore(next);
  },

  clear: () => set({ past: [], future: [] }),
  pause: () => set({ isPaused: true }),
  resume: () => set({ isPaused: false }),
  canUndo: () => get().past.length > 0,
  canRedo: () => get().future.length > 0,
}));
