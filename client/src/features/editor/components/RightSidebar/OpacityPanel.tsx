// ============================================================
// PrintCraft Studio — Opacity & Blend Mode Panel
// ============================================================

import type { CanvasObject, BlendMode } from '@shared/types/design.types';

const BLEND_MODES: { value: BlendMode; label: string }[] = [
  { value: 'normal', label: 'Normal' },
  { value: 'multiply', label: 'Multiply' },
  { value: 'screen', label: 'Screen' },
  { value: 'overlay', label: 'Overlay' },
  { value: 'darken', label: 'Darken' },
  { value: 'lighten', label: 'Lighten' },
  { value: 'color-dodge', label: 'Color Dodge' },
  { value: 'color-burn', label: 'Color Burn' },
  { value: 'hard-light', label: 'Hard Light' },
  { value: 'soft-light', label: 'Soft Light' },
  { value: 'difference', label: 'Difference' },
  { value: 'exclusion', label: 'Exclusion' },
];

interface Props {
  obj: CanvasObject;
  onUpdate: (updates: Partial<CanvasObject>) => void;
}

export function OpacityPanel({ obj, onUpdate }: Props) {
  return (
    <div className="space-y-3">
      {/* Opacity Slider */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-surface-400 w-14">Opacity</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={obj.opacity}
          onChange={(e) => onUpdate({ opacity: Number(e.target.value) })}
          className="flex-1"
        />
        <span className="text-[10px] font-medium text-surface-600 w-10 text-right">
          {Math.round(obj.opacity * 100)}%
        </span>
      </div>

      {/* Blend Mode */}
      <div>
        <span className="text-[10px] text-surface-400 block mb-1.5">Blend Mode</span>
        <select
          value={obj.blendMode}
          onChange={(e) => onUpdate({ blendMode: e.target.value as BlendMode })}
          className="w-full input-compact"
        >
          {BLEND_MODES.map(bm => (
            <option key={bm.value} value={bm.value}>{bm.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
