// ============================================================
// PrintCraft Studio — Templates Panel
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Clock, TrendingUp } from 'lucide-react';
import { useEditorStore, createTextObject, createShapeObject } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

const CATEGORIES = ['All', 'Business', 'Marketing', 'Events', 'Social', 'Photo', 'Minimal'];

const TEMPLATE_PREVIEWS = [
  { id: 't1', name: 'Corporate Blue', category: 'Business', colors: ['#1E40AF', '#3B82F6', '#DBEAFE'], gradient: 'from-blue-700 to-blue-400' },
  { id: 't2', name: 'Elegant Gold', category: 'Business', colors: ['#92400E', '#D97706', '#FEF3C7'], gradient: 'from-amber-700 to-amber-400' },
  { id: 't3', name: 'Modern Gradient', category: 'Marketing', colors: ['#7C3AED', '#EC4899', '#F9A8D4'], gradient: 'from-violet-600 to-pink-500' },
  { id: 't4', name: 'Clean Minimal', category: 'Minimal', colors: ['#18181B', '#71717A', '#F4F4F5'], gradient: 'from-zinc-800 to-zinc-500' },
  { id: 't5', name: 'Nature Green', category: 'Photo', colors: ['#065F46', '#10B981', '#D1FAE5'], gradient: 'from-emerald-800 to-emerald-400' },
  { id: 't6', name: 'Sunset Vibes', category: 'Social', colors: ['#DC2626', '#F97316', '#FDE68A'], gradient: 'from-red-600 to-orange-400' },
  { id: 't7', name: 'Ocean Deep', category: 'Marketing', colors: ['#0E7490', '#06B6D4', '#CFFAFE'], gradient: 'from-cyan-700 to-cyan-400' },
  { id: 't8', name: 'Royal Purple', category: 'Events', colors: ['#581C87', '#A855F7', '#F3E8FF'], gradient: 'from-purple-800 to-purple-400' },
  { id: 't9', name: 'Warm Earth', category: 'Minimal', colors: ['#78350F', '#D97706', '#FEF3C7'], gradient: 'from-yellow-900 to-yellow-600' },
  { id: 't10', name: 'Ice Blue', category: 'Business', colors: ['#164E63', '#22D3EE', '#ECFEFF'], gradient: 'from-cyan-800 to-cyan-300' },
  { id: 't11', name: 'Rose Petal', category: 'Events', colors: ['#9F1239', '#FB7185', '#FFE4E6'], gradient: 'from-rose-800 to-rose-400' },
  { id: 't12', name: 'Midnight', category: 'Social', colors: ['#1E1B4B', '#6366F1', '#E0E7FF'], gradient: 'from-indigo-950 to-indigo-500' },
];

export function TemplatesPanel() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const pushState = useHistoryStore(s => s.pushState);
  const addObject = useEditorStore(s => s.addObject);
  const setPageBackground = useEditorStore(s => s.setPageBackground);
  const activePageIndex = useEditorStore(s => s.activePageIndex);

  const filtered = TEMPLATE_PREVIEWS.filter(t => {
    if (activeCategory !== 'All' && t.category !== activeCategory) return false;
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const applyTemplate = (template: typeof TEMPLATE_PREVIEWS[0]) => {
    pushState();
    // Set background color
    setPageBackground(activePageIndex, { type: 'color', color: template.colors[2] });

    // Add sample objects
    addObject(createTextObject({
      text: template.name,
      fontSize: 36,
      fontWeight: 700,
      fill: template.colors[0],
      x: 80,
      y: 80,
      width: 400,
    }));
    addObject(createTextObject({
      text: 'Your subtitle goes here',
      fontSize: 16,
      fontWeight: 400,
      fill: template.colors[1],
      x: 80,
      y: 140,
      width: 400,
    }));
    addObject(createShapeObject('rectangle', {
      x: 80,
      y: 200,
      width: 60,
      height: 4,
      fill: template.colors[1],
    }));
  };

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-3">Templates</h3>

      {/* Search */}
      <div className="relative mb-3">
        <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-surface-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search templates..."
          className="w-full pl-8 pr-3 py-2 text-xs bg-surface-50 border border-surface-200
            rounded-lg outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-2.5 py-1 text-[11px] font-medium rounded-full transition-all ${
              activeCategory === cat
                ? 'bg-brand-500 text-white'
                : 'bg-surface-100 text-surface-500 hover:bg-surface-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Quick Filters */}
      <div className="flex gap-2 mb-4">
        {[
          { icon: TrendingUp, label: 'Trending' },
          { icon: Clock, label: 'Recent' },
          { icon: Star, label: 'Favorites' },
        ].map(({ icon: Icon, label }) => (
          <button key={label} className="flex items-center gap-1 px-2 py-1 text-[10px] font-medium
            text-surface-400 hover:text-surface-600 hover:bg-surface-50 rounded transition-colors">
            <Icon size={12} />
            {label}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-2 gap-2">
        {filtered.map((template, idx) => (
          <motion.button
            key={template.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.03 }}
            onClick={() => applyTemplate(template)}
            className="group relative rounded-xl overflow-hidden border border-surface-200
              hover:border-brand-300 hover:shadow-md transition-all duration-200"
          >
            <div className={`aspect-[3/2] bg-gradient-to-br ${template.gradient} p-3 flex flex-col justify-end`}>
              <div className="flex gap-1 mb-1.5">
                {template.colors.map((c, i) => (
                  <div key={i} className="w-3 h-3 rounded-full border border-white/30" style={{ background: c }} />
                ))}
              </div>
              <div className="text-[10px] font-semibold text-white/90 text-left">{template.name}</div>
            </div>
            <div className="absolute inset-0 bg-brand-500/0 group-hover:bg-brand-500/10 transition-colors
              flex items-center justify-center">
              <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100
                transition-opacity bg-brand-600/80 px-2 py-1 rounded">
                Use Template
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
