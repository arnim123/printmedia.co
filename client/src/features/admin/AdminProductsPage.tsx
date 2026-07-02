// ============================================================
// PrintCraft Admin — Products Management Page
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, Search, Edit2, Trash2, Eye, MoreVertical, Filter,
  ArrowUpDown, Package, ChevronDown, ToggleLeft, ToggleRight,
} from 'lucide-react';
import { STOREFRONT_PRODUCTS } from '@/data/mockProducts';
import { formatCurrency } from '@/lib/utils';

export function AdminProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  const products = STOREFRONT_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Products</h1>
          <p className="text-sm text-surface-500">{products.length} products in your catalog</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <div className="flex gap-2">
          <select className="px-3 py-2 bg-white border border-surface-200 rounded-xl text-sm focus:outline-none">
            <option>All Categories</option>
            <option>Business Cards</option>
            <option>Flyers</option>
            <option>Brochures</option>
            <option>Stickers</option>
          </select>
          <select className="px-3 py-2 bg-white border border-surface-200 rounded-xl text-sm focus:outline-none">
            <option>All Status</option>
            <option>Active</option>
            <option>Draft</option>
            <option>Archived</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-surface-50/50 text-surface-500 font-semibold text-xs uppercase tracking-wider border-b border-surface-100">
                <th className="px-5 py-3 w-8"><input type="checkbox" className="rounded border-surface-300" /></th>
                <th className="px-5 py-3">Product</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Base Price</th>
                <th className="px-5 py-3">Min. Qty</th>
                <th className="px-5 py-3">Rating</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100">
              {products.map((product, idx) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  className="hover:bg-surface-50/50 group"
                >
                  <td className="px-5 py-3"><input type="checkbox" className="rounded border-surface-300" /></td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-100 to-brand-50 flex items-center justify-center text-lg flex-shrink-0">
                        {product.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-surface-900">{product.name}</p>
                        <p className="text-[10px] text-surface-400">{product.turnaround}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3"><span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-surface-100 text-surface-600">{product.category}</span></td>
                  <td className="px-5 py-3 font-medium text-surface-800">{formatCurrency(product.basePrice)}</td>
                  <td className="px-5 py-3 text-surface-600">{product.minQuantity}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1">
                      <span className="text-amber-500">★</span>
                      <span className="font-medium text-surface-700">{product.rating}</span>
                      <span className="text-[10px] text-surface-400">({product.reviewCount})</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">Active</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 hover:bg-surface-100 rounded-lg transition-colors" title="View"><Eye size={14} className="text-surface-400" /></button>
                      <button className="p-1.5 hover:bg-surface-100 rounded-lg transition-colors" title="Edit"><Edit2 size={14} className="text-surface-400" /></button>
                      <button className="p-1.5 hover:bg-red-50 rounded-lg transition-colors" title="Delete"><Trash2 size={14} className="text-red-400" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-surface-100 bg-surface-50/30">
          <p className="text-xs text-surface-400">Showing {products.length} of {products.length} products</p>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 text-xs font-medium bg-brand-600 text-white rounded-lg">1</button>
            <button className="px-3 py-1.5 text-xs font-medium text-surface-500 hover:bg-surface-100 rounded-lg">2</button>
          </div>
        </div>
      </div>
    </div>
  );
}
