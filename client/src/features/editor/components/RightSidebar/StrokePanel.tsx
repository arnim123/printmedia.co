// ============================================================
// PrintCraft Studio — Stroke Panel
// ============================================================

import { HexColorPicker } from 'react-colorful';
import { useState } from 'react';
import type { CanvasObject, StrokeConfig } from '@shared/types/design.types';

interface Props {
  obj: CanvasObject;
  onUpdate: (updates: Partial<CanvasObject>) => void;
}

export function StrokePanel({ obj, onUpdate }: Props) {
  const [showPicker, setShowPicker] = useState(false);
  const stroke = obj.stroke;

  const updateStroke = (updates: Partial<StrokeConfig>) => {
    onUpdate({ stroke: { ...stroke, ...updates } } as any);
  };

  return (
    <div>
      {/* Enable/Disable */}
      <label className="flex items-center gap-2 mb-3 cursor-pointer">
        <input
          type="checkbox"
          checked={stroke.enabled}
          onChange={(e) => updateStroke({ enabled: e.target.checked })}
          className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500"
        />
        <span className="text-xs text-surface-600">Enable Stroke</span>
      </label>

      {stroke.enabled && (
        <>
          {/* Color */}
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={() => setShowPicker(!showPicker)}
              className="w-7 h-7 rounded-md border border-surface-200"
              style={{ background: stroke.color }}
            />
            <input
              type="text"
              value={stroke.color}
              onChange={(e) => updateStroke({ color: e.target.value })}
              className="flex-1 input-compact font-mono"
            />
          </div>

          {showPicker && (
            <div className="mb-3">
              <HexColorPicker
                color={stroke.color}
                onChange={(c) => updateStroke({ color: c })}
                style={{ width: '100%', height: 120 }}
              />
            </div>
          )}

          {/* Width */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[11px] text-surface-500 w-12">Width</span>
            <input
              type="range"
              min={0.5}
              max={20}
              step={0.5}
              value={stroke.width}
              onChange={(e) => updateStroke({ width: parseFloat(e.target.value) })}
              className="flex-1"
            />
            <span className="text-[11px] text-surface-600 w-8 text-right">{stroke.width}px</span>
          </div>

          {/* Dash Pattern */}
          <div>
            <span className="text-[11px] text-surface-500 block mb-1.5">Style</span>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: 'Solid', dash: undefined },
                { label: 'Dash', dash: [8, 4] },
                { label: 'Dot', dash: [2, 4] },
              ].map(({ label, dash }) => (
                <button
                  key={label}
                  onClick={() => updateStroke({ dashArray: dash })}
                  className={`py-1.5 text-[10px] font-medium rounded-md transition-all ${
                    JSON.stringify(stroke.dashArray) === JSON.stringify(dash)
                      ? 'bg-brand-500 text-white'
                      : 'bg-surface-100 text-surface-500 hover:bg-surface-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
