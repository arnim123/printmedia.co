// ============================================================
// PrintCraft Studio — Text Panel
// Text presets, font browser, add text to canvas
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search } from 'lucide-react';
import { useEditorStore, createTextObject } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

const FONT_LIST = [
  'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
  'Raleway', 'Oswald', 'Playfair Display', 'Merriweather',
  'Source Sans 3', 'Nunito', 'Ubuntu', 'Rubik', 'Work Sans',
  'Outfit', 'DM Sans', 'Space Grotesk', 'Sora', 'Manrope',
  'Bebas Neue', 'Dancing Script', 'Pacifico', 'Lobster', 'Caveat',
  'Permanent Marker', 'Righteous', 'Abril Fatface', 'Cinzel', 'Cormorant Garamond',
];

const TEXT_PRESETS = [
  { label: 'Add Heading', fontSize: 48, fontWeight: 700 as const, text: 'Add a heading' },
  { label: 'Add Subheading', fontSize: 28, fontWeight: 600 as const, text: 'Add a subheading' },
  { label: 'Add Body Text', fontSize: 16, fontWeight: 400 as const, text: 'Add body text' },
  { label: 'Add Caption', fontSize: 12, fontWeight: 400 as const, text: 'Add a caption' },
];

export function TextPanel() {
  const [fontSearch, setFontSearch] = useState('');
  const addObject = useEditorStore(s => s.addObject);
  const pushState = useHistoryStore(s => s.pushState);

  const addText = (preset: typeof TEXT_PRESETS[0]) => {
    pushState();
    addObject(createTextObject({
      text: preset.text,
      fontSize: preset.fontSize,
      fontWeight: preset.fontWeight,
      width: 350,
      height: preset.fontSize * 1.5,
      x: 150,
      y: 150,
    }));
  };

  const addWithFont = (fontFamily: string) => {
    pushState();
    addObject(createTextObject({
      text: fontFamily,
      fontFamily,
      fontSize: 28,
      fontWeight: 400,
      width: 350,
      x: 150,
      y: 150,
    }));
  };

  const filteredFonts = FONT_LIST.filter(f =>
    f.toLowerCase().includes(fontSearch.toLowerCase())
  );

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-3">Text</h3>

      {/* Text Presets */}
      <div className="space-y-2 mb-5">
        {TEXT_PRESETS.map((preset, idx) => (
          <motion.button
            key={preset.label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => addText(preset)}
            className="w-full text-left px-3 py-2.5 rounded-xl border border-surface-200
              hover:border-brand-300 hover:bg-brand-50/30 transition-all group"
          >
            <span style={{ fontSize: Math.min(preset.fontSize * 0.5, 20), fontWeight: preset.fontWeight }}
              className="text-surface-700 group-hover:text-brand-700 transition-colors">
              {preset.label}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Custom Text Button */}
      <button
        onClick={() => addText({ label: 'Custom', fontSize: 20, fontWeight: 400, text: 'Your text here' })}
        className="w-full flex items-center justify-center gap-2 py-2.5 mb-5 text-xs font-medium
          text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-sm transition-colors"
      >
        <Plus size={14} />
        Add Custom Text
      </button>

      {/* Font Browser */}
      <div className="border-t border-surface-100 pt-4">
        <h4 className="panel-section-title">Font Library</h4>

        <div className="relative mb-3">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            value={fontSearch}
            onChange={(e) => setFontSearch(e.target.value)}
            placeholder="Search fonts..."
            className="w-full pl-8 pr-3 py-2 text-xs bg-surface-50 border border-surface-200
              rounded-lg outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
          />
        </div>

        <div className="space-y-1 max-h-[400px] overflow-y-auto">
          {filteredFonts.map((font) => (
            <button
              key={font}
              onClick={() => addWithFont(font)}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-surface-50
                transition-colors group flex items-center justify-between"
            >
              <span className="text-sm text-surface-700 group-hover:text-brand-600" style={{ fontFamily: font }}>
                {font}
              </span>
              <Plus size={14} className="text-surface-300 group-hover:text-brand-500 transition-colors opacity-0 group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
