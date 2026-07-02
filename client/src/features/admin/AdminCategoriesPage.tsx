// ============================================================
// PrintCraft Admin — Categories Management Page
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, GripVertical, FolderTree, Package, Eye, EyeOff } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/data/mockProducts';

export function AdminCategoriesPage() {
  const [categories] = useState(PRODUCT_CATEGORIES);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Categories</h1>
          <p className="text-sm text-surface-500">Organize your products into categories</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Category List */}
        <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-surface-100 bg-surface-50/50">
            <h3 className="text-sm font-bold text-surface-800 flex items-center gap-2"><FolderTree size={16} className="text-brand-500" /> All Categories</h3>
          </div>
          <div className="divide-y divide-surface-100">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-center gap-4 px-5 py-4 hover:bg-surface-50/50 group"
              >
                <GripVertical size={16} className="text-surface-300 cursor-grab" />
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-100 to-brand-50 flex items-center justify-center text-lg flex-shrink-0">
                  {cat.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-surface-800">{cat.name}</h4>
                  <p className="text-[10px] text-surface-400">{cat.productCount} products • /{cat.slug}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${cat.productCount > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-surface-100 text-surface-400'}`}>
                  {cat.productCount > 0 ? 'Active' : 'Empty'}
                </span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 hover:bg-surface-100 rounded-lg"><Edit2 size={13} className="text-surface-400" /></button>
                  <button className="p-1.5 hover:bg-red-50 rounded-lg"><Trash2 size={13} className="text-red-400" /></button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Category Settings */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-surface-200 p-6">
            <h3 className="text-sm font-bold text-surface-800 mb-4">Add New Category</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-surface-500 block mb-1.5">Category Name</label>
                <input type="text" placeholder="e.g. Packaging" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
              </div>
              <div>
                <label className="text-xs font-semibold text-surface-500 block mb-1.5">Slug</label>
                <input type="text" placeholder="packaging" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
              </div>
              <div>
                <label className="text-xs font-semibold text-surface-500 block mb-1.5">Description</label>
                <textarea rows={3} placeholder="Brief description of this category..." className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
              </div>
              <div>
                <label className="text-xs font-semibold text-surface-500 block mb-1.5">Icon (Emoji)</label>
                <input type="text" placeholder="📦" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-surface-700">Visible on storefront</label>
                <button className="text-brand-600"><Eye size={20} /></button>
              </div>
              <button className="w-full px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold rounded-xl transition-colors">Create Category</button>
            </div>
          </div>

          <div className="bg-blue-50/50 rounded-2xl border border-blue-100 p-5">
            <h4 className="text-sm font-bold text-blue-800 mb-2">💡 Tip</h4>
            <p className="text-xs text-blue-600">Drag and drop categories to reorder them. The order here determines how they appear on the storefront navigation.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
