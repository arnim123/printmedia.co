// ============================================================
// PrintCraft Admin — Templates Management Page
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit2, Trash2, Eye, Palette, Copy, Download, Filter } from 'lucide-react';
import { MOCK_TEMPLATES } from '@/data/mockTemplates';
import { formatDate } from '@/lib/utils';

export function AdminTemplatesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = ['all', ...new Set(MOCK_TEMPLATES.map(t => t.category))];
  const templates = MOCK_TEMPLATES.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = filterCategory === 'all' || t.category === filterCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Templates</h1>
          <p className="text-sm text-surface-500">{templates.length} design templates available</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
          <Plus size={16} /> Upload Template
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search templates..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-colors ${
                filterCategory === cat ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-surface-600 border-surface-200 hover:border-surface-300'
              }`}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {templates.map((template, idx) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04 }}
            className="bg-white rounded-2xl border border-surface-200 overflow-hidden group hover:shadow-lg transition-shadow"
          >
            <div
              className="aspect-[4/3] relative"
              style={{ background: `linear-gradient(135deg, ${template.colors[0]}25, ${template.colors[1] || template.colors[0]}35)` }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `${template.colors[0]}30` }}>
                  <Palette size={24} style={{ color: template.colors[0] }} />
                </div>
              </div>
              {template.premium && (
                <span className="absolute top-3 left-3 px-2 py-0.5 text-[9px] font-bold bg-amber-400 text-amber-900 rounded-full">PREMIUM</span>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 flex items-center justify-center gap-2 transition-all opacity-0 group-hover:opacity-100">
                <button className="p-2.5 bg-white rounded-xl shadow-lg hover:bg-surface-50"><Eye size={14} /></button>
                <button className="p-2.5 bg-white rounded-xl shadow-lg hover:bg-surface-50"><Edit2 size={14} /></button>
                <button className="p-2.5 bg-white rounded-xl shadow-lg hover:bg-surface-50"><Copy size={14} /></button>
                <button className="p-2.5 bg-white rounded-xl shadow-lg hover:bg-surface-50"><Trash2 size={14} className="text-red-500" /></button>
              </div>
            </div>
            <div className="p-4">
              <h4 className="text-sm font-bold text-surface-800 truncate">{template.name}</h4>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-[10px] text-surface-400">{template.category}</span>
                <span className="text-[10px] text-surface-400">{template.industry}</span>
              </div>
              <div className="flex gap-1 mt-2">
                {template.colors.map((c, i) => (
                  <div key={i} className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ background: c }} />
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
