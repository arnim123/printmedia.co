// ============================================================
// PrintCraft Studio — Icons Panel
// Searchable icon gallery using Lucide icons
// ============================================================

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { useEditorStore, createTextObject } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

// Get a subset of useful icons
const ICON_NAMES = [
  'Heart', 'Star', 'Sun', 'Moon', 'Cloud', 'Zap', 'Music', 'Camera',
  'Phone', 'Mail', 'MapPin', 'Clock', 'Calendar', 'User', 'Users',
  'Home', 'Building', 'Car', 'Plane', 'Ship', 'Bike', 'Train',
  'ShoppingCart', 'ShoppingBag', 'Gift', 'Coffee', 'Utensils',
  'Wifi', 'Bluetooth', 'Globe', 'Link', 'Download', 'Upload',
  'Check', 'X', 'Plus', 'Minus', 'AlertCircle', 'Info',
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'ChevronUp', 'ChevronDown', 'ChevronLeft', 'ChevronRight',
  'Facebook', 'Twitter', 'Instagram', 'Linkedin', 'Youtube', 'Github',
  'Sparkles', 'Flame', 'Leaf', 'Flower2', 'TreePine', 'Mountain',
  'Award', 'Trophy', 'Medal', 'Crown', 'Gem', 'Diamond',
  'Lock', 'Unlock', 'Key', 'Shield', 'ShieldCheck',
  'Lightbulb', 'Rocket', 'Target', 'Flag', 'Bookmark',
  'Palette', 'Brush', 'Pen', 'Pencil', 'Eraser',
  'Eye', 'EyeOff', 'Bell', 'BellOff',
  'ThumbsUp', 'ThumbsDown', 'HandMetal', 'PartyPopper',
  'Smile', 'Frown', 'Meh', 'Laugh',
];

export function IconsPanel() {
  const [search, setSearch] = useState('');
  const addObject = useEditorStore(s => s.addObject);
  const pushState = useHistoryStore(s => s.pushState);

  const filteredIcons = useMemo(() => {
    return ICON_NAMES.filter(name =>
      name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const addIcon = (iconName: string) => {
    pushState();
    // Add as text with icon placeholder — in production would use SVG
    addObject(createTextObject({
      text: iconName,
      fontSize: 14,
      fontFamily: 'Inter',
      fontWeight: 500,
      fill: '#6366F1',
      width: 100,
      height: 30,
      x: 200,
      y: 200,
      name: `Icon: ${iconName}`,
    }));
  };

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-3">Icons</h3>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-surface-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search icons..."
          className="w-full pl-8 pr-3 py-2 text-xs bg-surface-50 border border-surface-200
            rounded-lg outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
        />
      </div>

      {/* Icon Grid */}
      <div className="grid grid-cols-5 gap-1.5">
        {filteredIcons.map((iconName, idx) => {
          const IconComponent = (LucideIcons as any)[iconName];
          if (!IconComponent) return null;

          return (
            <motion.button
              key={iconName}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: Math.min(idx * 0.01, 0.3) }}
              onClick={() => addIcon(iconName)}
              title={iconName}
              className="w-full aspect-square flex items-center justify-center rounded-lg
                border border-transparent hover:border-brand-200 hover:bg-brand-50/50
                transition-all group"
            >
              <IconComponent
                size={20}
                strokeWidth={1.5}
                className="text-surface-500 group-hover:text-brand-600 transition-colors"
              />
            </motion.button>
          );
        })}
      </div>

      {filteredIcons.length === 0 && (
        <div className="text-center py-8">
          <Search size={24} className="mx-auto text-surface-200 mb-2" />
          <p className="text-xs text-surface-400">No icons found</p>
        </div>
      )}
    </div>
  );
}
