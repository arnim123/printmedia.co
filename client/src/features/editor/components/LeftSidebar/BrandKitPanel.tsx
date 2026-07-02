// ============================================================
// PrintCraft Studio — Brand Kit Panel
// Brand colors, fonts, and logos
// ============================================================

import { useState } from 'react';
import { Plus, Trash2, Palette, Type, Image as ImageIcon } from 'lucide-react';
import { HexColorPicker } from 'react-colorful';

export function BrandKitPanel() {
  const [brandColors, setBrandColors] = useState<string[]>(['#6366F1', '#EC4899', '#1E293B', '#F8FAFC']);
  const [brandFonts, setBrandFonts] = useState<string[]>(['Inter', 'Playfair Display']);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [newColor, setNewColor] = useState('#6366F1');

  const addColor = () => {
    setBrandColors(prev => [...prev, newColor]);
    setShowColorPicker(false);
  };

  const removeColor = (idx: number) => {
    setBrandColors(prev => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-1">Brand Kit</h3>
      <p className="text-[10px] text-surface-400 mb-4">Manage your brand identity</p>

      {/* Brand Colors */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="panel-section-title mb-0">Brand Colors</span>
          <button
            onClick={() => setShowColorPicker(!showColorPicker)}
            className="p-1 rounded-md hover:bg-surface-100 text-surface-400 hover:text-brand-600 transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-2">
          {brandColors.map((color, idx) => (
            <div key={idx} className="relative group">
              <button
                className="w-10 h-10 rounded-xl border-2 border-surface-200 hover:border-brand-300
                  transition-all shadow-sm hover:shadow"
                style={{ background: color }}
                title={color}
              />
              <button
                onClick={() => removeColor(idx)}
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white
                  flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={8} />
              </button>
              <span className="block text-center text-[8px] text-surface-400 mt-0.5 font-mono">
                {color.toUpperCase()}
              </span>
            </div>
          ))}
        </div>

        {showColorPicker && (
          <div className="p-2 bg-surface-50 rounded-xl border border-surface-200 mb-2">
            <HexColorPicker color={newColor} onChange={setNewColor} style={{ width: '100%', height: 120 }} />
            <div className="flex gap-2 mt-2">
              <button onClick={addColor} className="flex-1 py-1.5 text-xs font-medium text-white bg-brand-600 rounded-lg">
                Add Color
              </button>
              <button onClick={() => setShowColorPicker(false)} className="px-3 py-1.5 text-xs text-surface-500 hover:bg-surface-200 rounded-lg">
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Brand Fonts */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="panel-section-title mb-0">Brand Fonts</span>
          <button className="p-1 rounded-md hover:bg-surface-100 text-surface-400 hover:text-brand-600 transition-colors">
            <Plus size={14} />
          </button>
        </div>

        <div className="space-y-1.5">
          {brandFonts.map((font, idx) => (
            <div key={idx} className="flex items-center justify-between px-3 py-2 rounded-lg bg-surface-50 group">
              <div>
                <span className="text-sm text-surface-800" style={{ fontFamily: font }}>{font}</span>
                <span className="text-[10px] text-surface-400 ml-2">{idx === 0 ? 'Heading' : 'Body'}</span>
              </div>
              <button
                onClick={() => setBrandFonts(prev => prev.filter((_, i) => i !== idx))}
                className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-50 text-surface-300 hover:text-red-500 transition-all"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Brand Logos */}
      <div>
        <span className="panel-section-title">Brand Logos</span>
        <button
          onClick={() => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*,.svg';
            input.click();
          }}
          className="w-full flex flex-col items-center gap-2 py-6 rounded-xl border-2 border-dashed
            border-surface-200 hover:border-brand-300 hover:bg-brand-50/20 transition-all cursor-pointer"
        >
          <ImageIcon size={20} className="text-surface-300" />
          <span className="text-xs text-surface-400">Upload Logo</span>
        </button>
      </div>
    </div>
  );
}
