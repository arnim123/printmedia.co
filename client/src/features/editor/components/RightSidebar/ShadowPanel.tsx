// ============================================================
// PrintCraft Studio — Shadow Panel
// ============================================================

import { HexColorPicker } from 'react-colorful';
import { useState } from 'react';
import type { CanvasObject, ShadowConfig } from '@shared/types/design.types';

interface Props {
  obj: CanvasObject;
  onUpdate: (updates: Partial<CanvasObject>) => void;
}

export function ShadowPanel({ obj, onUpdate }: Props) {
  const [showPicker, setShowPicker] = useState(false);
  const shadow = obj.shadow;

  const updateShadow = (updates: Partial<ShadowConfig>) => {
    onUpdate({ shadow: { ...shadow, ...updates } } as any);
  };

  return (
    <div>
      <label className="flex items-center gap-2 mb-3 cursor-pointer">
        <input
          type="checkbox"
          checked={shadow.enabled}
          onChange={(e) => updateShadow({ enabled: e.target.checked })}
          className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500"
        />
        <span className="text-xs text-surface-600">Enable Shadow</span>
      </label>

      {shadow.enabled && (
        <div className="space-y-3">
          {/* Color */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-surface-400 w-10">Color</span>
            <button
              onClick={() => setShowPicker(!showPicker)}
              className="w-6 h-6 rounded-md border border-surface-200"
              style={{ background: shadow.color }}
            />
            <input
              type="text"
              value={shadow.color}
              onChange={(e) => updateShadow({ color: e.target.value })}
              className="flex-1 input-compact font-mono text-[10px]"
            />
          </div>

          {showPicker && (
            <HexColorPicker
              color={shadow.color.replace(/rgba?\([^)]+\)/, '#000000')}
              onChange={(c) => updateShadow({ color: c })}
              style={{ width: '100%', height: 100 }}
            />
          )}

          {/* Blur */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-surface-400 w-10">Blur</span>
            <input type="range" min={0} max={50} value={shadow.blur}
              onChange={(e) => updateShadow({ blur: Number(e.target.value) })} className="flex-1" />
            <span className="text-[10px] text-surface-500 w-6 text-right">{shadow.blur}</span>
          </div>

          {/* Offset X */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-surface-400 w-10">X</span>
            <input type="range" min={-30} max={30} value={shadow.offsetX}
              onChange={(e) => updateShadow({ offsetX: Number(e.target.value) })} className="flex-1" />
            <span className="text-[10px] text-surface-500 w-6 text-right">{shadow.offsetX}</span>
          </div>

          {/* Offset Y */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-surface-400 w-10">Y</span>
            <input type="range" min={-30} max={30} value={shadow.offsetY}
              onChange={(e) => updateShadow({ offsetY: Number(e.target.value) })} className="flex-1" />
            <span className="text-[10px] text-surface-500 w-6 text-right">{shadow.offsetY}</span>
          </div>
        </div>
      )}
    </div>
  );
}
