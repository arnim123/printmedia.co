// ============================================================
// PrintCraft Studio — Transform Panel
// Position, size, rotation controls
// ============================================================

import { RotateCcw } from 'lucide-react';
import type { CanvasObject } from '@shared/types/design.types';

interface Props {
  obj: CanvasObject | null;
  onUpdate: (updates: Partial<CanvasObject>) => void;
}

function PropInput({ label, value, onChange, suffix = 'px', min, max, step = 1 }: {
  label: string; value: number; onChange: (v: number) => void;
  suffix?: string; min?: number; max?: number; step?: number;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] text-surface-400 w-5 font-medium">{label}</span>
      <input
        type="number"
        value={Math.round(value * 10) / 10}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        max={max}
        step={step}
        className="flex-1 input-compact text-center"
      />
      <span className="text-[9px] text-surface-300 w-4">{suffix}</span>
    </div>
  );
}

export function TransformPanel({ obj, onUpdate }: Props) {
  if (!obj) {
    return <p className="text-xs text-surface-400">Select an object</p>;
  }

  return (
    <div className="space-y-2">
      {/* Position */}
      <div className="grid grid-cols-2 gap-2">
        <PropInput label="X" value={obj.x} onChange={(v) => onUpdate({ x: v })} />
        <PropInput label="Y" value={obj.y} onChange={(v) => onUpdate({ y: v })} />
      </div>

      {/* Size */}
      <div className="grid grid-cols-2 gap-2">
        <PropInput label="W" value={obj.width} onChange={(v) => onUpdate({ width: Math.max(1, v) })} min={1} />
        <PropInput label="H" value={obj.height} onChange={(v) => onUpdate({ height: Math.max(1, v) })} min={1} />
      </div>

      {/* Rotation */}
      <div className="flex items-center gap-2">
        <PropInput label="R" value={obj.rotation} onChange={(v) => onUpdate({ rotation: v })} suffix="°" min={-360} max={360} />
        <button
          onClick={() => onUpdate({ rotation: 0 })}
          className="w-7 h-7 rounded-md bg-surface-100 hover:bg-surface-200 flex items-center justify-center text-surface-400"
          title="Reset rotation"
        >
          <RotateCcw size={12} />
        </button>
      </div>
    </div>
  );
}
