// ============================================================
// PrintCraft Studio — Editor Page (Main Layout)
// 3-column layout: Left Sidebar | Canvas | Right Sidebar
// ============================================================

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TopToolbar } from './components/Toolbar/TopToolbar';
import { LeftSidebar } from './components/LeftSidebar/LeftSidebar';
import { RightSidebar } from './components/RightSidebar/RightSidebar';
import { DesignCanvas } from './components/Canvas/DesignCanvas';
import { PageSwitcher } from './components/Shared/PageSwitcher';
import { ZoomControls } from './components/Shared/ZoomControls';
import { ContextMenu } from './components/Shared/ContextMenu';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useAutoSave } from './hooks/useAutoSave';
import { useUIStore } from './store/uiStore';

export function EditorPage() {
  useKeyboardShortcuts();
  useAutoSave();

  const leftPanelOpen = useUIStore(s => s.leftPanelOpen);
  const rightPanelOpen = useUIStore(s => s.rightPanelOpen);
  const previewMode = useUIStore(s => s.previewMode);

  // Close context menu on escape
  useEffect(() => {
    const handleClick = () => useUIStore.getState().hideContextMenu();
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col bg-surface-100 overflow-hidden">
      {/* Top Toolbar */}
      <AnimatePresence>
        {!previewMode && (
          <motion.div
            initial={{ y: -48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -48, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <TopToolbar />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <AnimatePresence>
          {leftPanelOpen && !previewMode && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 320, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="flex-shrink-0 overflow-hidden"
            >
              <LeftSidebar />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Canvas Area */}
        <div className="flex-1 relative overflow-hidden bg-surface-200/50">
          <DesignCanvas />

          {/* Zoom Controls */}
          {!previewMode && (
            <div className="absolute bottom-4 right-4 z-10">
              <ZoomControls />
            </div>
          )}

          {/* Page Switcher */}
          {!previewMode && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
              <PageSwitcher />
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <AnimatePresence>
          {rightPanelOpen && !previewMode && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="flex-shrink-0 overflow-hidden"
            >
              <RightSidebar />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Context Menu */}
      <ContextMenu />
    </div>
  );
}
