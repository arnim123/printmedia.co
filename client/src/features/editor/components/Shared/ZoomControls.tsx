// ============================================================
// PrintCraft Studio — Zoom Controls
// ============================================================

import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, Maximize2, RotateCcw } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

export function ZoomControls() {
  const zoom = useUIStore(s => s.zoom);
  const zoomIn = useUIStore(s => s.zoomIn);
  const zoomOut = useUIStore(s => s.zoomOut);
  const zoomToFit = useUIStore(s => s.zoomToFit);
  const zoomToActual = useUIStore(s => s.zoomToActual);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass rounded-xl shadow-elevated flex items-center"
    >
      <button
        onClick={zoomOut}
        className="w-8 h-8 flex items-center justify-center hover:bg-surface-100
          rounded-l-xl transition-colors text-surface-500 hover:text-surface-700"
        title="Zoom Out"
      >
        <ZoomOut size={14} />
      </button>

      <button
        onClick={zoomToFit}
        className="px-2 h-8 flex items-center justify-center hover:bg-surface-100
          transition-colors text-xs font-medium text-surface-600 min-w-[52px]"
        title="Fit to Screen"
      >
        {Math.round(zoom * 100)}%
      </button>

      <button
        onClick={zoomIn}
        className="w-8 h-8 flex items-center justify-center hover:bg-surface-100
          transition-colors text-surface-500 hover:text-surface-700"
        title="Zoom In"
      >
        <ZoomIn size={14} />
      </button>

      <div className="w-px h-4 bg-surface-200" />

      <button
        onClick={zoomToActual}
        className="w-8 h-8 flex items-center justify-center hover:bg-surface-100
          rounded-r-xl transition-colors text-surface-500 hover:text-surface-700"
        title="100%"
      >
        <Maximize2 size={12} />
      </button>
    </motion.div>
  );
}
