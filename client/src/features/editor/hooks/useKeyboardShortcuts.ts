// ============================================================
// PrintCraft Studio — Keyboard Shortcuts Hook
// ============================================================

import { useEffect, useCallback } from 'react';
import { useEditorStore } from '../store/editorStore';
import { useHistoryStore } from '../store/historyStore';
import { useUIStore } from '../store/uiStore';

export function useKeyboardShortcuts() {
  const editor = useEditorStore();
  const history = useHistoryStore();
  const ui = useUIStore();

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const isInputFocused = ['INPUT', 'TEXTAREA', 'SELECT'].includes(
      (document.activeElement?.tagName || '')
    );
    if (isInputFocused) return;

    const isMeta = e.metaKey || e.ctrlKey;

    // Undo
    if (isMeta && e.key === 'z' && !e.shiftKey) {
      e.preventDefault();
      history.undo();
      return;
    }

    // Redo
    if (isMeta && e.key === 'z' && e.shiftKey) {
      e.preventDefault();
      history.redo();
      return;
    }

    // Copy
    if (isMeta && e.key === 'c') {
      e.preventDefault();
      editor.copySelected();
      return;
    }

    // Cut
    if (isMeta && e.key === 'x') {
      e.preventDefault();
      history.pushState();
      editor.cutSelected();
      return;
    }

    // Paste
    if (isMeta && e.key === 'v') {
      e.preventDefault();
      history.pushState();
      editor.paste();
      return;
    }

    // Select All
    if (isMeta && e.key === 'a') {
      e.preventDefault();
      editor.selectAll();
      return;
    }

    // Duplicate
    if (isMeta && e.key === 'd') {
      e.preventDefault();
      history.pushState();
      editor.duplicateSelectedObjects();
      return;
    }

    // Group
    if (isMeta && e.key === 'g' && !e.shiftKey) {
      e.preventDefault();
      history.pushState();
      editor.groupSelected();
      return;
    }

    // Ungroup
    if (isMeta && e.key === 'g' && e.shiftKey) {
      e.preventDefault();
      history.pushState();
      editor.ungroupSelected();
      return;
    }

    // Save
    if (isMeta && e.key === 's') {
      e.preventDefault();
      const data = JSON.stringify({
        pages: editor.pages,
        productType: editor.productType,
        productSizeId: editor.productSizeId,
        projectName: editor.projectName,
      });
      localStorage.setItem('printcraft-autosave', data);
      return;
    }

    // Lock
    if (isMeta && e.key === 'l') {
      e.preventDefault();
      if (editor.selectedIds.length > 0) {
        editor.toggleLock(editor.selectedIds[0]);
      }
      return;
    }

    // Delete / Backspace
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      history.pushState();
      editor.removeSelectedObjects();
      return;
    }

    // Arrow keys — move objects
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      if (editor.selectedIds.length === 0) return;
      e.preventDefault();
      const delta = e.shiftKey ? 10 : 1;
      const updates: Record<string, number> = {};

      switch (e.key) {
        case 'ArrowUp': updates.y = -delta; break;
        case 'ArrowDown': updates.y = delta; break;
        case 'ArrowLeft': updates.x = -delta; break;
        case 'ArrowRight': updates.x = delta; break;
      }

      editor.selectedIds.forEach(id => {
        const obj = editor.getObject(id);
        if (obj && !obj.locked) {
          editor.updateObject(id, {
            x: obj.x + (updates.x || 0),
            y: obj.y + (updates.y || 0),
          });
        }
      });
      return;
    }

    // Bring forward / Send backward
    if (e.key === ']' && !isMeta) {
      if (editor.selectedIds.length > 0) {
        editor.bringForward(editor.selectedIds[0]);
      }
      return;
    }
    if (e.key === '[' && !isMeta) {
      if (editor.selectedIds.length > 0) {
        editor.sendBackward(editor.selectedIds[0]);
      }
      return;
    }

    // Zoom
    if (isMeta && (e.key === '=' || e.key === '+')) {
      e.preventDefault();
      ui.zoomIn();
      return;
    }
    if (isMeta && e.key === '-') {
      e.preventDefault();
      ui.zoomOut();
      return;
    }
    if (isMeta && e.key === '0') {
      e.preventDefault();
      ui.zoomToFit();
      return;
    }

    // Escape — deselect
    if (e.key === 'Escape') {
      editor.clearSelection();
      ui.hideContextMenu();
      if (ui.previewMode) ui.setPreviewMode(false);
      return;
    }

    // Tool shortcuts
    if (e.key === 'v' || e.key === 'V') { ui.setActiveTool('select'); return; }
    if (e.key === 't' || e.key === 'T') { ui.setActiveTool('text'); return; }
    if (e.key === 's' && !isMeta) { ui.setActiveTool('shape'); return; }

  }, [editor, history, ui]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
