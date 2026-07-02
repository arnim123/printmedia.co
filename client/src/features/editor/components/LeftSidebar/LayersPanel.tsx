// ============================================================
// PrintCraft Studio — Layers Panel
// Layer tree with drag reorder, visibility, lock
// ============================================================

import { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { Eye, EyeOff, Lock, Unlock, GripVertical, Type, Image, Square, QrCode, Barcode, Group } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';
import type { CanvasObject } from '@shared/types/design.types';

const TYPE_ICONS: Record<string, React.ElementType> = {
  text: Type,
  image: Image,
  shape: Square,
  qrcode: QrCode,
  barcode: Barcode,
  group: Group,
};

export function LayersPanel() {
  const activePage = useEditorStore(s => s.activePage);
  const selectedIds = useEditorStore(s => s.selectedIds);
  const setSelectedIds = useEditorStore(s => s.setSelectedIds);
  const toggleVisibility = useEditorStore(s => s.toggleVisibility);
  const toggleLock = useEditorStore(s => s.toggleLock);
  const updateObject = useEditorStore(s => s.updateObject);
  const reorderObject = useEditorStore(s => s.reorderObject);
  const pushState = useHistoryStore(s => s.pushState);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Reverse order so topmost layer appears first
  const layers = [...activePage.objects].reverse();

  const handleReorder = (reordered: CanvasObject[]) => {
    pushState();
    const reversed = [...reordered].reverse();
    reversed.forEach((obj, idx) => {
      reorderObject(obj.id, idx);
    });
  };

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-3">Layers</h3>

      {layers.length === 0 ? (
        <div className="text-center py-12">
          <Square size={28} className="mx-auto text-surface-200 mb-2" />
          <p className="text-xs text-surface-400">No objects on canvas</p>
          <p className="text-[10px] text-surface-300 mt-1">Add elements from other panels</p>
        </div>
      ) : (
        <Reorder.Group
          axis="y"
          values={layers}
          onReorder={handleReorder}
          className="space-y-0.5"
        >
          {layers.map((obj) => {
            const Icon = TYPE_ICONS[obj.type] || Square;
            const isSelected = selectedIds.includes(obj.id);

            return (
              <Reorder.Item
                key={obj.id}
                value={obj}
                className={`
                  flex items-center gap-1.5 px-2 py-1.5 rounded-lg cursor-pointer
                  transition-all group
                  ${isSelected
                    ? 'bg-brand-50 border border-brand-200'
                    : 'hover:bg-surface-50 border border-transparent'
                  }
                  ${!obj.visible ? 'opacity-50' : ''}
                `}
                onClick={() => setSelectedIds([obj.id])}
              >
                {/* Drag Handle */}
                <GripVertical size={12} className="text-surface-300 cursor-grab flex-shrink-0" />

                {/* Type Icon */}
                <Icon size={14} className={`flex-shrink-0 ${isSelected ? 'text-brand-600' : 'text-surface-400'}`} />

                {/* Name */}
                {editingId === obj.id ? (
                  <input
                    type="text"
                    defaultValue={obj.name}
                    autoFocus
                    onBlur={(e) => {
                      updateObject(obj.id, { name: e.target.value });
                      setEditingId(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        updateObject(obj.id, { name: (e.target as HTMLInputElement).value });
                        setEditingId(null);
                      }
                    }}
                    className="flex-1 min-w-0 text-xs bg-white border border-brand-300 rounded px-1 py-0.5 outline-none"
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <span
                    className="flex-1 min-w-0 truncate text-xs text-surface-700"
                    onDoubleClick={(e) => { e.stopPropagation(); setEditingId(obj.id); }}
                  >
                    {obj.name}
                  </span>
                )}

                {/* Visibility Toggle */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleVisibility(obj.id); }}
                  className="p-0.5 rounded opacity-0 group-hover:opacity-100 hover:bg-surface-200 transition-all"
                >
                  {obj.visible
                    ? <Eye size={12} className="text-surface-400" />
                    : <EyeOff size={12} className="text-surface-300" />
                  }
                </button>

                {/* Lock Toggle */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleLock(obj.id); }}
                  className="p-0.5 rounded opacity-0 group-hover:opacity-100 hover:bg-surface-200 transition-all"
                >
                  {obj.locked
                    ? <Lock size={12} className="text-amber-500" />
                    : <Unlock size={12} className="text-surface-300" />
                  }
                </button>
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
      )}

      {/* Layer Count */}
      <div className="mt-3 pt-3 border-t border-surface-100">
        <p className="text-[10px] text-surface-400 text-center">
          {layers.length} layer{layers.length !== 1 ? 's' : ''} · Page: {activePage.name}
        </p>
      </div>
    </div>
  );
}
