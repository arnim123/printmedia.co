// ============================================================
// PrintCraft Studio — Alignment Panel
// ============================================================

import {
  AlignStartHorizontal, AlignCenterHorizontal, AlignEndHorizontal,
  AlignStartVertical, AlignCenterVertical, AlignEndVertical,
  Columns3, Rows3
} from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

export function AlignmentPanel() {
  const alignObjects = useEditorStore(s => s.alignObjects);
  const distributeObjects = useEditorStore(s => s.distributeObjects);
  const selectedIds = useEditorStore(s => s.selectedIds);
  const pushState = useHistoryStore(s => s.pushState);

  const disabled = selectedIds.length === 0;

  const align = (type: 'left' | 'right' | 'center' | 'top' | 'bottom' | 'middle') => {
    pushState();
    alignObjects(type);
  };

  return (
    <div className="space-y-3">
      {/* Horizontal Alignment */}
      <div>
        <span className="text-[10px] text-surface-400 block mb-1.5">Align</span>
        <div className="grid grid-cols-6 gap-1">
          {[
            { icon: AlignStartHorizontal, action: 'left' as const, label: 'Left' },
            { icon: AlignCenterHorizontal, action: 'center' as const, label: 'Center' },
            { icon: AlignEndHorizontal, action: 'right' as const, label: 'Right' },
            { icon: AlignStartVertical, action: 'top' as const, label: 'Top' },
            { icon: AlignCenterVertical, action: 'middle' as const, label: 'Middle' },
            { icon: AlignEndVertical, action: 'bottom' as const, label: 'Bottom' },
          ].map(({ icon: Icon, action, label }) => (
            <button
              key={action}
              onClick={() => align(action)}
              disabled={disabled}
              title={label}
              className="py-2 rounded-md bg-surface-100 hover:bg-surface-200 disabled:opacity-30
                disabled:cursor-not-allowed flex items-center justify-center transition-colors"
            >
              <Icon size={14} className="text-surface-500" />
            </button>
          ))}
        </div>
      </div>

      {/* Distribution */}
      <div>
        <span className="text-[10px] text-surface-400 block mb-1.5">Distribute</span>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => { pushState(); distributeObjects('horizontal'); }}
            disabled={selectedIds.length < 3}
            className="py-2 text-[10px] font-medium rounded-md bg-surface-100 hover:bg-surface-200
              disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 transition-colors"
          >
            <Columns3 size={12} className="text-surface-500" />
            <span className="text-surface-600">Horizontal</span>
          </button>
          <button
            onClick={() => { pushState(); distributeObjects('vertical'); }}
            disabled={selectedIds.length < 3}
            className="py-2 text-[10px] font-medium rounded-md bg-surface-100 hover:bg-surface-200
              disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 transition-colors"
          >
            <Rows3 size={12} className="text-surface-500" />
            <span className="text-surface-600">Vertical</span>
          </button>
        </div>
      </div>
    </div>
  );
}
