// ============================================================
// PrintCraft Studio — Context Menu
// Right-click context menu with common actions
// ============================================================

import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy, Scissors, Clipboard, Trash2, ArrowUpFromLine, ArrowDownFromLine,
  ArrowUpToLine, ArrowDownToLine, Lock, Unlock, Eye, EyeOff,
  Group, Ungroup, FlipHorizontal, FlipVertical, Layers
} from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useEditorStore } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

interface MenuItem {
  label: string;
  icon: React.ElementType;
  shortcut?: string;
  action: () => void;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
}

export function ContextMenu() {
  const visible = useUIStore(s => s.contextMenuVisible);
  const position = useUIStore(s => s.contextMenuPosition);
  const hide = useUIStore(s => s.hideContextMenu);

  const editor = useEditorStore();
  const history = useHistoryStore();

  const hasSelection = editor.selectedIds.length > 0;
  const selectedObj = hasSelection ? editor.activePage.objects.find(o => o.id === editor.selectedIds[0]) : null;

  const items: MenuItem[] = [
    { label: 'Copy', icon: Copy, shortcut: '⌘C', action: () => editor.copySelected(), disabled: !hasSelection },
    { label: 'Cut', icon: Scissors, shortcut: '⌘X', action: () => { history.pushState(); editor.cutSelected(); }, disabled: !hasSelection },
    { label: 'Paste', icon: Clipboard, shortcut: '⌘V', action: () => { history.pushState(); editor.paste(); }, disabled: editor.clipboard.length === 0, divider: true },

    { label: 'Duplicate', icon: Copy, shortcut: '⌘D', action: () => { history.pushState(); editor.duplicateSelectedObjects(); }, disabled: !hasSelection },
    { label: 'Delete', icon: Trash2, shortcut: 'Del', action: () => { history.pushState(); editor.removeSelectedObjects(); }, disabled: !hasSelection, danger: true, divider: true },

    { label: 'Bring to Front', icon: ArrowUpToLine, action: () => hasSelection && editor.bringToFront(editor.selectedIds[0]), disabled: !hasSelection },
    { label: 'Bring Forward', icon: ArrowUpFromLine, shortcut: ']', action: () => hasSelection && editor.bringForward(editor.selectedIds[0]), disabled: !hasSelection },
    { label: 'Send Backward', icon: ArrowDownFromLine, shortcut: '[', action: () => hasSelection && editor.sendBackward(editor.selectedIds[0]), disabled: !hasSelection },
    { label: 'Send to Back', icon: ArrowDownToLine, action: () => hasSelection && editor.sendToBack(editor.selectedIds[0]), disabled: !hasSelection, divider: true },

    { label: 'Group', icon: Group, shortcut: '⌘G', action: () => { history.pushState(); editor.groupSelected(); }, disabled: editor.selectedIds.length < 2 },
    { label: 'Ungroup', icon: Ungroup, shortcut: '⌘⇧G', action: () => { history.pushState(); editor.ungroupSelected(); }, disabled: !hasSelection, divider: true },

    { label: 'Flip Horizontal', icon: FlipHorizontal, action: () => hasSelection && editor.flipHorizontal(editor.selectedIds[0]), disabled: !hasSelection },
    { label: 'Flip Vertical', icon: FlipVertical, action: () => hasSelection && editor.flipVertical(editor.selectedIds[0]), disabled: !hasSelection, divider: true },

    { label: selectedObj?.locked ? 'Unlock' : 'Lock', icon: selectedObj?.locked ? Unlock : Lock, shortcut: '⌘L', action: () => hasSelection && editor.toggleLock(editor.selectedIds[0]), disabled: !hasSelection },
    { label: selectedObj?.visible === false ? 'Show' : 'Hide', icon: selectedObj?.visible === false ? Eye : EyeOff, action: () => hasSelection && editor.toggleVisibility(editor.selectedIds[0]), disabled: !hasSelection },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.1 }}
          className="fixed z-50 glass rounded-xl shadow-modal py-1.5 min-w-[200px]"
          style={{ left: position.x, top: position.y }}
          onClick={(e) => e.stopPropagation()}
        >
          {items.map((item, idx) => (
            <div key={idx}>
              <button
                onClick={() => { item.action(); hide(); }}
                disabled={item.disabled}
                className={`
                  w-full flex items-center gap-2.5 px-3 py-1.5 text-xs transition-colors
                  ${item.disabled
                    ? 'text-surface-300 cursor-not-allowed'
                    : item.danger
                      ? 'text-red-600 hover:bg-red-50'
                      : 'text-surface-700 hover:bg-surface-100'
                  }
                `}
              >
                <item.icon size={14} className="flex-shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.shortcut && (
                  <span className="text-[10px] text-surface-400 font-mono">{item.shortcut}</span>
                )}
              </button>
              {item.divider && <div className="my-1 h-px bg-surface-100" />}
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
