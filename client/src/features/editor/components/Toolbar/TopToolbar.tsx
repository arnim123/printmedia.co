// ============================================================
// PrintCraft Studio — Top Toolbar
// All editor actions: undo, redo, save, export, zoom, etc.
// ============================================================

import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Undo2, Redo2, Save, Download, Eye, ZoomIn, ZoomOut,
  Grid3X3, Magnet, Copy, Scissors, Clipboard, Trash2,
  ArrowUpFromLine, ArrowDownFromLine, AlignLeft, Group, Ungroup,
  Lock, Unlock, FlipHorizontal, FlipVertical, RotateCcw,
  MousePointer2, Type, Square, Pen, Hand, MoreHorizontal,
  ChevronDown, Maximize2, Sun, X, ArrowRight
} from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';
import { useUIStore } from '../../store/uiStore';
import { PaperSelectModal } from '@/components/PaperSelectModal';

function ToolbarBtn({ icon: Icon, label, onClick, active, disabled, danger }: {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      title={label}
      className={`
        flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-150
        ${active
          ? 'bg-brand-500 text-white shadow-sm'
          : disabled
            ? 'text-surface-300 cursor-not-allowed'
            : danger
              ? 'text-surface-500 hover:text-danger hover:bg-red-50'
              : 'text-surface-500 hover:text-surface-800 hover:bg-surface-100'
        }
      `}
    >
      <Icon size={16} strokeWidth={1.8} />
    </motion.button>
  );
}

function Divider() {
  return <div className="w-px h-6 bg-surface-200 mx-1" />;
}

export function TopToolbar() {
  const editor = useEditorStore();
  const history = useHistoryStore();
  const ui = useUIStore();
  const [showPaperModal, setShowPaperModal] = useState(false);

  const handleSave = useCallback(() => {
    const data = JSON.stringify({
      pages: editor.pages,
      productType: editor.productType,
      productSizeId: editor.productSizeId,
      projectName: editor.projectName,
    });
    localStorage.setItem('printcraft-autosave', data);

    // Show save feedback
    const el = document.getElementById('save-indicator');
    if (el) {
      el.classList.remove('opacity-0');
      el.classList.add('opacity-100');
      setTimeout(() => {
        el.classList.remove('opacity-100');
        el.classList.add('opacity-0');
      }, 1500);
    }
  }, [editor]);

  const handleExportPNG = useCallback(async () => {
    // Trigger PNG download
    const stage = document.querySelector('canvas');
    if (!stage) return;

    const konvaStage = (stage as any)?.__konvaNode?.getStage?.();
    // Fallback: use canvas toDataURL
    const dataUrl = stage.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `${editor.projectName}.png`;
    link.href = dataUrl;
    link.click();
  }, [editor.projectName]);

  const handleDelete = useCallback(() => {
    history.pushState();
    editor.removeSelectedObjects();
  }, [editor, history]);

  const handleDuplicate = useCallback(() => {
    history.pushState();
    editor.duplicateSelectedObjects();
  }, [editor, history]);

  const hasSelection = editor.selectedIds.length > 0;

  return (
    <div className="h-12 bg-white border-b border-surface-200 flex items-center px-3 gap-1 relative z-20">
      {/* Logo / Project Name */}
      <div className="flex items-center gap-2 mr-3 min-w-0">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xs font-bold">P</span>
        </div>
        <input
          type="text"
          value={editor.projectName}
          onChange={(e) => editor.setProjectName(e.target.value)}
          className="text-sm font-medium text-surface-800 bg-transparent border-none outline-none
            hover:bg-surface-50 focus:bg-surface-50 rounded px-1.5 py-0.5 max-w-[160px] truncate transition-colors"
        />
      </div>

      <Divider />

      {/* Tool Selector */}
      <div className="flex items-center gap-0.5">
        <ToolbarBtn icon={MousePointer2} label="Select (V)" onClick={() => ui.setActiveTool('select')} active={ui.activeTool === 'select'} />
        <ToolbarBtn icon={Type} label="Text (T)" onClick={() => ui.setActiveTool('text')} active={ui.activeTool === 'text'} />
        <ToolbarBtn icon={Square} label="Shape (S)" onClick={() => ui.setActiveTool('shape')} active={ui.activeTool === 'shape'} />
        <ToolbarBtn icon={Hand} label="Pan (Space)" onClick={() => ui.setActiveTool('pan')} active={ui.activeTool === 'pan'} />
      </div>

      <Divider />

      {/* Undo / Redo */}
      <div className="flex items-center gap-0.5">
        <ToolbarBtn icon={Undo2} label="Undo (⌘Z)" onClick={() => history.undo()} disabled={!history.canUndo()} />
        <ToolbarBtn icon={Redo2} label="Redo (⌘⇧Z)" onClick={() => history.redo()} disabled={!history.canRedo()} />
      </div>

      <Divider />

      {/* Clipboard */}
      <div className="flex items-center gap-0.5">
        <ToolbarBtn icon={Copy} label="Copy (⌘C)" onClick={() => editor.copySelected()} disabled={!hasSelection} />
        <ToolbarBtn icon={Scissors} label="Cut (⌘X)" onClick={() => { history.pushState(); editor.cutSelected(); }} disabled={!hasSelection} />
        <ToolbarBtn icon={Clipboard} label="Paste (⌘V)" onClick={() => { history.pushState(); editor.paste(); }} disabled={editor.clipboard.length === 0} />
      </div>

      <Divider />

      {/* Object Actions */}
      <div className="flex items-center gap-0.5">
        <ToolbarBtn icon={Copy} label="Duplicate (⌘D)" onClick={handleDuplicate} disabled={!hasSelection} />
        <ToolbarBtn icon={Trash2} label="Delete (Del)" onClick={handleDelete} disabled={!hasSelection} danger />
      </div>

      <Divider />

      {/* Ordering */}
      <div className="flex items-center gap-0.5">
        <ToolbarBtn icon={ArrowUpFromLine} label="Bring Forward" onClick={() => hasSelection && editor.bringForward(editor.selectedIds[0])} disabled={!hasSelection} />
        <ToolbarBtn icon={ArrowDownFromLine} label="Send Backward" onClick={() => hasSelection && editor.sendBackward(editor.selectedIds[0])} disabled={!hasSelection} />
      </div>

      <Divider />

      {/* Alignment */}
      <div className="flex items-center gap-0.5">
        <ToolbarBtn icon={AlignLeft} label="Align" onClick={() => hasSelection && editor.alignObjects('center')} disabled={!hasSelection} />
        <ToolbarBtn icon={Group} label="Group (⌘G)" onClick={() => { history.pushState(); editor.groupSelected(); }} disabled={editor.selectedIds.length < 2} />
        <ToolbarBtn icon={Ungroup} label="Ungroup (⌘⇧G)" onClick={() => { history.pushState(); editor.ungroupSelected(); }} disabled={!hasSelection} />
      </div>

      <Divider />

      {/* Transform */}
      <div className="flex items-center gap-0.5">
        <ToolbarBtn icon={FlipHorizontal} label="Flip Horizontal" onClick={() => hasSelection && editor.flipHorizontal(editor.selectedIds[0])} disabled={!hasSelection} />
        <ToolbarBtn icon={FlipVertical} label="Flip Vertical" onClick={() => hasSelection && editor.flipVertical(editor.selectedIds[0])} disabled={!hasSelection} />
        <ToolbarBtn icon={Lock} label="Lock (⌘L)" onClick={() => hasSelection && editor.toggleLock(editor.selectedIds[0])} disabled={!hasSelection} />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* View Controls */}
      <div className="flex items-center gap-0.5">
        <ToolbarBtn icon={Grid3X3} label="Grid" onClick={() => ui.toggleGrid()} active={ui.showGrid} />
        <ToolbarBtn icon={Magnet} label="Snap" onClick={() => ui.toggleSnap()} active={ui.snapEnabled} />

        {/* Zoom Indicator */}
        <button
          onClick={() => ui.zoomToFit()}
          className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-surface-500
            hover:text-surface-800 hover:bg-surface-100 rounded-lg transition-colors"
        >
          {Math.round(ui.zoom * 100)}%
        </button>
      </div>

      <Divider />

      {/* Actions */}
      <div className="flex items-center gap-1">
        <ToolbarBtn icon={Eye} label="Preview" onClick={() => ui.setPreviewMode(!ui.previewMode)} active={ui.previewMode} />

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-surface-600
            hover:bg-surface-100 rounded-lg transition-colors"
        >
          <Save size={14} />
          Save
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleExportPNG}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white
            bg-brand-600 hover:bg-brand-700 rounded-lg shadow-sm transition-colors"
        >
          <Download size={14} />
          Export
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowPaperModal(true)}
          className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white
            bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors"
        >
          Next
          <ArrowRight size={14} />
        </motion.button>
      </div>

      {/* Save indicator */}
      <div
        id="save-indicator"
        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 bg-surface-800 text-white
          text-xs font-medium rounded-lg shadow-lg opacity-0 transition-opacity duration-300 pointer-events-none"
      >
        ✓ Saved
      </div>

      {/* Paper Selection Modal */}
      <PaperSelectModal
        open={showPaperModal}
        onClose={() => setShowPaperModal(false)}
        productName={editor.projectName || 'Custom Design'}
      />
    </div>
  );
}
