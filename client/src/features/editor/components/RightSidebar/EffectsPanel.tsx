// ============================================================
// PrintCraft Studio — Effects Panel (Image)
// Brightness, contrast, saturation, hue, blur controls
// ============================================================

import type { ImageObject, CanvasObject } from '@shared/types/design.types';

interface Props {
  obj: ImageObject;
  onUpdate: (updates: Partial<CanvasObject>) => void;
}

const EFFECTS = [
  { key: 'brightness', label: 'Brightness', min: -1, max: 1, step: 0.05, default: 0 },
  { key: 'contrast', label: 'Contrast', min: -100, max: 100, step: 5, default: 0 },
  { key: 'saturation', label: 'Saturation', min: -2, max: 2, step: 0.1, default: 0 },
  { key: 'hue', label: 'Hue', min: 0, max: 360, step: 5, default: 0 },
  { key: 'blur', label: 'Blur', min: 0, max: 20, step: 0.5, default: 0 },
] as const;

export function EffectsPanel({ obj, onUpdate }: Props) {
  return (
    <div className="space-y-3">
      {EFFECTS.map(({ key, label, min, max, step, default: defaultVal }) => (
        <div key={key} className="flex items-center gap-2">
          <span className="text-[10px] text-surface-400 w-16">{label}</span>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={(obj as any)[key] ?? defaultVal}
            onChange={(e) => onUpdate({ [key]: Number(e.target.value) } as any)}
            className="flex-1"
          />
          <span className="text-[10px] text-surface-500 w-8 text-right">
            {Math.round(((obj as any)[key] ?? defaultVal) * (key === 'brightness' || key === 'saturation' ? 100 : 1))}
            {key === 'hue' ? '°' : key === 'blur' ? 'px' : ''}
          </span>
        </div>
      ))}

      {/* Flip Controls */}
      <div className="pt-2 border-t border-surface-100">
        <span className="text-[10px] text-surface-400 block mb-1.5">Flip</span>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => onUpdate({ flipX: !obj.flipX } as any)}
            className={`py-1.5 text-[10px] font-medium rounded-md transition-all ${
              obj.flipX ? 'bg-brand-500 text-white' : 'bg-surface-100 text-surface-500 hover:bg-surface-200'
            }`}
          >
            Flip X
          </button>
          <button
            onClick={() => onUpdate({ flipY: !obj.flipY } as any)}
            className={`py-1.5 text-[10px] font-medium rounded-md transition-all ${
              obj.flipY ? 'bg-brand-500 text-white' : 'bg-surface-100 text-surface-500 hover:bg-surface-200'
            }`}
          >
            Flip Y
          </button>
        </div>
      </div>

      {/* Reset */}
      <button
        onClick={() => onUpdate({ brightness: 0, contrast: 0, saturation: 0, hue: 0, blur: 0 } as any)}
        className="w-full py-1.5 text-[10px] font-medium text-surface-400 hover:text-surface-600
          bg-surface-50 hover:bg-surface-100 rounded-md transition-colors"
      >
        Reset All Effects
      </button>
    </div>
  );
}
