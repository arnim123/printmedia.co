// ============================================================
// PrintCraft Studio — Fill Panel
// ============================================================

import { HexColorPicker, HexColorInput } from 'react-colorful';
import { useState } from 'react';
import type { CanvasObject, TextObject, ShapeObject } from '@shared/types/design.types';

const QUICK_COLORS = [
  '#000000', '#FFFFFF', '#EF4444', '#F97316', '#F59E0B', '#10B981',
  '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#64748B', '#D1D5DB',
];

interface Props {
  obj: CanvasObject;
  onUpdate: (updates: Partial<CanvasObject>) => void;
}

export function FillPanel({ obj, onUpdate }: Props) {
  const currentColor = (obj as TextObject | ShapeObject).fill || '#000000';
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div>
      {/* Current Color */}
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setShowPicker(!showPicker)}
          className="w-8 h-8 rounded-lg border border-surface-200 hover:border-brand-300 transition-colors cursor-pointer"
          style={{ background: currentColor }}
        />
        <HexColorInput
          color={currentColor}
          onChange={(c) => onUpdate({ fill: c } as any)}
          className="flex-1 input-compact font-mono uppercase"
          prefixed
        />
      </div>

      {/* Color Picker */}
      {showPicker && (
        <div className="mb-3">
          <HexColorPicker
            color={currentColor}
            onChange={(c) => onUpdate({ fill: c } as any)}
            style={{ width: '100%', height: 140 }}
          />
        </div>
      )}

      {/* Quick Colors */}
      <div className="grid grid-cols-6 gap-1.5">
        {QUICK_COLORS.map(c => (
          <button
            key={c}
            onClick={() => onUpdate({ fill: c } as any)}
            className={`w-full aspect-square rounded-md border transition-all hover:scale-110
              ${currentColor === c ? 'border-brand-500 ring-1 ring-brand-200' : 'border-surface-200'}`}
            style={{ background: c }}
          />
        ))}
      </div>
    </div>
  );
}
