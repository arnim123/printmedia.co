// ============================================================
// PrintCraft Studio — Background Panel
// Solid color, gradient, and pattern backgrounds
// ============================================================

import { useState } from 'react';
import { HexColorPicker, HexColorInput } from 'react-colorful';
import { Droplet, Palette, Image as ImageIcon } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

const PRESET_COLORS = [
  '#FFFFFF', '#F8FAFC', '#F1F5F9', '#E2E8F0', '#CBD5E1',
  '#94A3B8', '#64748B', '#475569', '#334155', '#1E293B',
  '#0F172A', '#000000',
  '#FEF2F2', '#FEE2E2', '#FECACA', '#FCA5A5', '#F87171',
  '#EF4444', '#DC2626', '#B91C1C',
  '#FFF7ED', '#FFEDD5', '#FED7AA', '#FDBA74', '#FB923C',
  '#F97316', '#EA580C', '#C2410C',
  '#FEFCE8', '#FEF9C3', '#FDE68A', '#FCD34D', '#FBBF24',
  '#F59E0B', '#D97706', '#B45309',
  '#F0FDF4', '#DCFCE7', '#BBF7D0', '#86EFAC', '#4ADE80',
  '#22C55E', '#16A34A', '#15803D',
  '#F0F9FF', '#E0F2FE', '#BAE6FD', '#7DD3FC', '#38BDF8',
  '#0EA5E9', '#0284C7', '#0369A1',
  '#EEF2FF', '#E0E7FF', '#C7D2FE', '#A5B4FC', '#818CF8',
  '#6366F1', '#4F46E5', '#4338CA',
  '#FAF5FF', '#F3E8FF', '#E9D5FF', '#D8B4FE', '#C084FC',
  '#A855F7', '#9333EA', '#7E22CE',
  '#FDF2F8', '#FCE7F3', '#FBCFE8', '#F9A8D4', '#F472B6',
  '#EC4899', '#DB2777', '#BE185D',
];

const GRADIENT_PRESETS = [
  { from: '#667eea', to: '#764ba2', name: 'Indigo Purple' },
  { from: '#f093fb', to: '#f5576c', name: 'Pink Red' },
  { from: '#4facfe', to: '#00f2fe', name: 'Blue Cyan' },
  { from: '#43e97b', to: '#38f9d7', name: 'Green Teal' },
  { from: '#fa709a', to: '#fee140', name: 'Pink Yellow' },
  { from: '#a18cd1', to: '#fbc2eb', name: 'Purple Pink' },
  { from: '#fccb90', to: '#d57eeb', name: 'Orange Purple' },
  { from: '#e0c3fc', to: '#8ec5fc', name: 'Lavender Blue' },
];

type BgTab = 'color' | 'gradient' | 'image';

export function BackgroundPanel() {
  const [activeTab, setActiveTab] = useState<BgTab>('color');
  const [customColor, setCustomColor] = useState('#FFFFFF');
  const pushState = useHistoryStore(s => s.pushState);
  const setPageBackground = useEditorStore(s => s.setPageBackground);
  const activePageIndex = useEditorStore(s => s.activePageIndex);
  const activePage = useEditorStore(s => s.activePage);

  const currentBgColor = activePage.background.color || '#FFFFFF';

  const applyColor = (color: string) => {
    pushState();
    setPageBackground(activePageIndex, { type: 'color', color });
  };

  const applyGradient = (from: string, to: string) => {
    pushState();
    setPageBackground(activePageIndex, {
      type: 'gradient',
      gradient: { type: 'linear', angle: 135, stops: [{ offset: 0, color: from }, { offset: 1, color: to }] },
    });
  };

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-3">Background</h3>

      {/* Tab Switcher */}
      <div className="flex gap-1 p-0.5 bg-surface-100 rounded-lg mb-4">
        {[
          { id: 'color' as BgTab, icon: Droplet, label: 'Color' },
          { id: 'gradient' as BgTab, icon: Palette, label: 'Gradient' },
          { id: 'image' as BgTab, icon: ImageIcon, label: 'Image' },
        ].map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium
              rounded-md transition-all ${
              activeTab === id
                ? 'bg-white text-surface-800 shadow-sm'
                : 'text-surface-400 hover:text-surface-600'
            }`}
          >
            <Icon size={12} />
            {label}
          </button>
        ))}
      </div>

      {/* Color Tab */}
      {activeTab === 'color' && (
        <div>
          {/* Color Picker */}
          <div className="mb-4 rounded-xl overflow-hidden">
            <HexColorPicker color={customColor} onChange={(c) => { setCustomColor(c); applyColor(c); }} style={{ width: '100%' }} />
          </div>

          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg border border-surface-200" style={{ background: currentBgColor }} />
            <HexColorInput
              color={customColor}
              onChange={(c) => { setCustomColor(c); applyColor(c); }}
              className="flex-1 input-compact font-mono uppercase"
              prefixed
            />
          </div>

          {/* Preset Colors */}
          <div className="panel-section-title">Preset Colors</div>
          <div className="grid grid-cols-8 gap-1.5">
            {PRESET_COLORS.map(color => (
              <button
                key={color}
                onClick={() => { setCustomColor(color); applyColor(color); }}
                className={`w-full aspect-square rounded-md border transition-all hover:scale-110
                  ${currentBgColor === color ? 'border-brand-500 ring-2 ring-brand-200' : 'border-surface-200'}`}
                style={{ background: color }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Gradient Tab */}
      {activeTab === 'gradient' && (
        <div className="grid grid-cols-2 gap-2">
          {GRADIENT_PRESETS.map((g) => (
            <button
              key={g.name}
              onClick={() => applyGradient(g.from, g.to)}
              className="rounded-xl overflow-hidden border border-surface-200 hover:border-brand-300
                hover:shadow-md transition-all group"
            >
              <div
                className="aspect-[3/2]"
                style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
              />
              <div className="px-2 py-1.5 text-[10px] font-medium text-surface-500 group-hover:text-brand-600">
                {g.name}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Image Tab */}
      {activeTab === 'image' && (
        <div className="text-center py-8">
          <ImageIcon size={32} className="mx-auto text-surface-200 mb-2" />
          <p className="text-xs text-surface-400 mb-2">Upload a background image</p>
          <button
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = 'image/*';
              input.onchange = (e) => {
                const file = (e.target as HTMLInputElement).files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  pushState();
                  setPageBackground(activePageIndex, { type: 'image', imageSrc: reader.result as string });
                };
                reader.readAsDataURL(file);
              };
              input.click();
            }}
            className="px-4 py-2 text-xs font-medium text-brand-600 bg-brand-50
              hover:bg-brand-100 rounded-lg transition-colors"
          >
            Choose Image
          </button>
        </div>
      )}
    </div>
  );
}
