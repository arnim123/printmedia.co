// ============================================================
// PrintCraft Studio — Page Switcher
// Navigate between pages (front/back/multi-page)
// ============================================================

import { motion } from 'framer-motion';
import { Plus, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';

export function PageSwitcher() {
  const pages = useEditorStore(s => s.pages);
  const activePageIndex = useEditorStore(s => s.activePageIndex);
  const setActivePage = useEditorStore(s => s.setActivePage);
  const addPage = useEditorStore(s => s.addPage);
  const removePage = useEditorStore(s => s.removePage);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass rounded-xl shadow-elevated px-2 py-1.5 flex items-center gap-1"
    >
      {/* Previous Page */}
      <button
        onClick={() => activePageIndex > 0 && setActivePage(activePageIndex - 1)}
        disabled={activePageIndex === 0}
        className="w-6 h-6 rounded-md flex items-center justify-center disabled:opacity-30 
          hover:bg-surface-100 transition-colors text-surface-500"
      >
        <ChevronLeft size={14} />
      </button>

      {/* Page Tabs */}
      <div className="flex gap-1">
        {pages.map((page, idx) => (
          <motion.button
            key={page.id}
            onClick={() => setActivePage(idx)}
            className={`
              relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
              transition-all
              ${idx === activePageIndex
                ? 'bg-brand-500 text-white shadow-sm'
                : 'text-surface-500 hover:bg-surface-100'
              }
            `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {page.name}
            {pages.length > 1 && idx === activePageIndex && (
              <button
                onClick={(e) => { e.stopPropagation(); removePage(idx); }}
                className="w-4 h-4 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center ml-0.5"
              >
                <X size={8} />
              </button>
            )}
          </motion.button>
        ))}
      </div>

      {/* Next Page */}
      <button
        onClick={() => activePageIndex < pages.length - 1 && setActivePage(activePageIndex + 1)}
        disabled={activePageIndex === pages.length - 1}
        className="w-6 h-6 rounded-md flex items-center justify-center disabled:opacity-30 
          hover:bg-surface-100 transition-colors text-surface-500"
      >
        <ChevronRight size={14} />
      </button>

      {/* Add Page */}
      <div className="w-px h-4 bg-surface-200 mx-0.5" />
      <button
        onClick={addPage}
        className="w-6 h-6 rounded-md flex items-center justify-center 
          hover:bg-surface-100 text-surface-400 hover:text-brand-600 transition-colors"
        title="Add Page"
      >
        <Plus size={14} />
      </button>
    </motion.div>
  );
}
