// ============================================================
// PrintCraft Studio — Photos Panel
// Stock photo search placeholder
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Image as ImageIcon } from 'lucide-react';
import { useEditorStore, createImageObject } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

// Placeholder stock photos using picsum
const STOCK_PHOTOS = Array.from({ length: 20 }, (_, i) => ({
  id: `photo-${i + 1}`,
  url: `https://picsum.photos/seed/${i + 10}/600/400`,
  thumbnail: `https://picsum.photos/seed/${i + 10}/300/200`,
  label: `Photo ${i + 1}`,
}));

export function PhotosPanel() {
  const [search, setSearch] = useState('');
  const addObject = useEditorStore(s => s.addObject);
  const pushState = useHistoryStore(s => s.pushState);

  const addPhoto = (url: string) => {
    pushState();
    addObject(createImageObject(url, {
      name: 'Stock Photo',
      width: 300,
      height: 200,
      x: 150,
      y: 150,
    }));
  };

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-3">Photos</h3>

      <div className="relative mb-4">
        <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-surface-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search photos..."
          className="w-full pl-8 pr-3 py-2 text-xs bg-surface-50 border border-surface-200
            rounded-lg outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        {STOCK_PHOTOS.map((photo, idx) => (
          <motion.button
            key={photo.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.02 }}
            onClick={() => addPhoto(photo.url)}
            className="group relative rounded-lg overflow-hidden border border-surface-200
              hover:border-brand-300 transition-all"
          >
            <img
              src={photo.thumbnail}
              alt={photo.label}
              className="w-full aspect-[3/2] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-brand-500/0 group-hover:bg-brand-500/10
              transition-colors flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity
                text-xs font-medium text-white bg-brand-600/80 px-2 py-1 rounded">
                Add
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
