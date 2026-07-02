// ============================================================
// PrintCraft Studio — Auto Save Hook
// Saves design to localStorage every 30 seconds
// ============================================================

import { useEffect, useRef } from 'react';
import { useEditorStore } from '../store/editorStore';

const AUTOSAVE_INTERVAL = 30000; // 30 seconds
const STORAGE_KEY = 'printcraft-autosave';

export function useAutoSave() {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Load saved design on mount
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.pages && data.pages.length > 0) {
          const store = useEditorStore.getState();
          store.loadDesign(data.pages, data.productType || 'business-card', data.productSizeId || 'bc-standard');
          if (data.projectName) store.setProjectName(data.projectName);
        }
      }
    } catch (err) {
      console.warn('Failed to load autosave:', err);
    }

    // Start autosave interval
    intervalRef.current = setInterval(() => {
      try {
        const state = useEditorStore.getState();
        const data = JSON.stringify({
          pages: state.pages,
          productType: state.productType,
          productSizeId: state.productSizeId,
          projectName: state.projectName,
          savedAt: new Date().toISOString(),
        });
        localStorage.setItem(STORAGE_KEY, data);
      } catch (err) {
        console.warn('Autosave failed:', err);
      }
    }, AUTOSAVE_INTERVAL);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);
}
