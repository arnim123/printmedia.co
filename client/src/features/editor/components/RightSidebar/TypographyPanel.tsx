// ============================================================
// PrintCraft Studio — Typography Panel
// Full text formatting controls
// ============================================================

import {
  Bold, Italic, Underline, Strikethrough,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  ChevronsUpDown, ArrowUpDown, Minus, Plus
} from 'lucide-react';
import type { TextObject, CanvasObject, FontWeight, TextAlign, TextDecoration, TextTransform } from '@shared/types/design.types';

const FONT_LIST = [
  'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
  'Raleway', 'Oswald', 'Playfair Display', 'Merriweather', 'Nunito',
  'Ubuntu', 'Rubik', 'Work Sans', 'Outfit', 'DM Sans', 'Space Grotesk',
  'Sora', 'Manrope', 'Bebas Neue', 'Dancing Script', 'Pacifico',
];

const FONT_WEIGHTS: { value: FontWeight; label: string }[] = [
  { value: 100, label: 'Thin' },
  { value: 200, label: 'ExtraLight' },
  { value: 300, label: 'Light' },
  { value: 400, label: 'Regular' },
  { value: 500, label: 'Medium' },
  { value: 600, label: 'SemiBold' },
  { value: 700, label: 'Bold' },
  { value: 800, label: 'ExtraBold' },
  { value: 900, label: 'Black' },
];

interface Props {
  obj: TextObject;
  onUpdate: (updates: Partial<CanvasObject>) => void;
}

function NumberInput({ value, onChange, min, max, step = 1, label }: {
  value: number; onChange: (v: number) => void; min: number; max: number; step?: number; label: string;
}) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-[10px] text-surface-400 w-16">{label}</span>
      <button onClick={() => onChange(Math.max(min, value - step))} className="w-5 h-5 rounded bg-surface-100 hover:bg-surface-200 flex items-center justify-center">
        <Minus size={10} />
      </button>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        max={max}
        step={step}
        className="w-14 text-center input-compact"
      />
      <button onClick={() => onChange(Math.min(max, value + step))} className="w-5 h-5 rounded bg-surface-100 hover:bg-surface-200 flex items-center justify-center">
        <Plus size={10} />
      </button>
    </div>
  );
}

export function TypographyPanel({ obj, onUpdate }: Props) {
  return (
    <div className="space-y-3">
      {/* Font Family */}
      <div>
        <select
          value={obj.fontFamily}
          onChange={(e) => onUpdate({ fontFamily: e.target.value } as any)}
          className="w-full input-compact"
          style={{ fontFamily: obj.fontFamily }}
        >
          {FONT_LIST.map(f => (
            <option key={f} value={f} style={{ fontFamily: f }}>{f}</option>
          ))}
        </select>
      </div>

      {/* Font Weight + Size */}
      <div className="grid grid-cols-2 gap-2">
        <select
          value={obj.fontWeight}
          onChange={(e) => onUpdate({ fontWeight: Number(e.target.value) } as any)}
          className="input-compact"
        >
          {FONT_WEIGHTS.map(fw => (
            <option key={fw.value} value={fw.value}>{fw.label}</option>
          ))}
        </select>

        <div className="flex items-center gap-1">
          <input
            type="number"
            value={obj.fontSize}
            onChange={(e) => onUpdate({ fontSize: Math.max(1, Number(e.target.value)) } as any)}
            min={1}
            max={500}
            className="w-full input-compact"
          />
          <span className="text-[10px] text-surface-400">px</span>
        </div>
      </div>

      {/* Style Toggles */}
      <div className="flex gap-1">
        {[
          { icon: Bold, active: obj.fontWeight >= 700, onClick: () => onUpdate({ fontWeight: (obj.fontWeight >= 700 ? 400 : 700) } as any) },
          { icon: Italic, active: obj.fontStyle === 'italic', onClick: () => onUpdate({ fontStyle: obj.fontStyle === 'italic' ? 'normal' : 'italic' } as any) },
          { icon: Underline, active: obj.textDecoration === 'underline', onClick: () => onUpdate({ textDecoration: (obj.textDecoration === 'underline' ? 'none' : 'underline') as TextDecoration } as any) },
          { icon: Strikethrough, active: obj.textDecoration === 'line-through', onClick: () => onUpdate({ textDecoration: (obj.textDecoration === 'line-through' ? 'none' : 'line-through') as TextDecoration } as any) },
        ].map(({ icon: Icon, active, onClick }, i) => (
          <button
            key={i}
            onClick={onClick}
            className={`flex-1 py-1.5 rounded-md flex items-center justify-center transition-all ${
              active ? 'bg-brand-500 text-white' : 'bg-surface-100 text-surface-500 hover:bg-surface-200'
            }`}
          >
            <Icon size={14} />
          </button>
        ))}
      </div>

      {/* Text Alignment */}
      <div className="flex gap-1">
        {[
          { icon: AlignLeft, value: 'left' as TextAlign },
          { icon: AlignCenter, value: 'center' as TextAlign },
          { icon: AlignRight, value: 'right' as TextAlign },
          { icon: AlignJustify, value: 'justify' as TextAlign },
        ].map(({ icon: Icon, value }) => (
          <button
            key={value}
            onClick={() => onUpdate({ textAlign: value } as any)}
            className={`flex-1 py-1.5 rounded-md flex items-center justify-center transition-all ${
              obj.textAlign === value
                ? 'bg-brand-500 text-white'
                : 'bg-surface-100 text-surface-500 hover:bg-surface-200'
            }`}
          >
            <Icon size={14} />
          </button>
        ))}
      </div>

      {/* Text Transform */}
      <div className="flex gap-1">
        {[
          { label: 'Aa', value: 'none' as TextTransform },
          { label: 'AA', value: 'uppercase' as TextTransform },
          { label: 'aa', value: 'lowercase' as TextTransform },
          { label: 'Aa', value: 'capitalize' as TextTransform },
        ].map(({ label, value }, idx) => (
          <button
            key={idx}
            onClick={() => onUpdate({ textTransform: value } as any)}
            className={`flex-1 py-1.5 text-[11px] font-medium rounded-md transition-all ${
              obj.textTransform === value
                ? 'bg-brand-500 text-white'
                : 'bg-surface-100 text-surface-500 hover:bg-surface-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Spacing */}
      <NumberInput label="Line Height" value={obj.lineHeight} onChange={(v) => onUpdate({ lineHeight: v } as any)} min={0.5} max={4} step={0.1} />
      <NumberInput label="Letter Sp." value={obj.letterSpacing} onChange={(v) => onUpdate({ letterSpacing: v } as any)} min={-10} max={50} step={0.5} />
    </div>
  );
}
