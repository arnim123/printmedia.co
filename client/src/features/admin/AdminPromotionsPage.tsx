// ============================================================
// PrintCraft Admin — Promotions Management Page
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Tag, Edit2, Trash2, Copy, Calendar, ToggleLeft, ToggleRight, Percent, DollarSign } from 'lucide-react';

const MOCK_PROMOTIONS = [
  { id: 'promo-1', code: 'SAVE10', type: 'percentage' as const, discount: 10, minOrder: 50, maxUses: 500, usedCount: 234, startsAt: '2025-06-01', expiresAt: '2025-08-31', active: true, description: '10% off orders over $50' },
  { id: 'promo-2', code: 'SAVE20', type: 'percentage' as const, discount: 20, minOrder: 100, maxUses: 200, usedCount: 89, startsAt: '2025-06-15', expiresAt: '2025-07-31', active: true, description: '20% off orders over $100' },
  { id: 'promo-3', code: 'WELCOME', type: 'flat' as const, discount: 15, minOrder: 0, maxUses: 1000, usedCount: 567, startsAt: '2025-01-01', expiresAt: '2025-12-31', active: true, description: '$15 off for new customers' },
  { id: 'promo-4', code: 'BULK50', type: 'percentage' as const, discount: 15, minOrder: 200, maxUses: 100, usedCount: 42, startsAt: '2025-07-01', expiresAt: '2025-09-30', active: true, description: '15% off bulk orders' },
  { id: 'promo-5', code: 'SUMMER25', type: 'percentage' as const, discount: 25, minOrder: 75, maxUses: 300, usedCount: 300, startsAt: '2025-05-01', expiresAt: '2025-06-30', active: false, description: 'Summer sale — expired' },
  { id: 'promo-6', code: 'FREESHIP', type: 'flat' as const, discount: 9.99, minOrder: 80, maxUses: 500, usedCount: 112, startsAt: '2025-07-01', expiresAt: '2025-07-31', active: true, description: 'Free shipping on orders over $80' },
];

export function AdminPromotionsPage() {
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Promotions</h1>
          <p className="text-sm text-surface-500">Manage discount codes and promotional offers</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
          <Plus size={16} /> Create Promotion
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: 'Active Promos', value: MOCK_PROMOTIONS.filter(p => p.active).length.toString(), color: 'text-emerald-600' },
          { label: 'Total Uses', value: MOCK_PROMOTIONS.reduce((s, p) => s + p.usedCount, 0).toLocaleString(), color: 'text-brand-600' },
          { label: 'Revenue Saved', value: '$4,521', color: 'text-amber-600' },
          { label: 'Conversion Lift', value: '+18%', color: 'text-purple-600' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-2xl border border-surface-200 p-5">
            <p className="text-xs font-semibold text-surface-500 uppercase">{stat.label}</p>
            <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Create Promo Form */}
      {showCreate && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-white rounded-2xl border border-surface-200 p-6">
          <h3 className="text-sm font-bold text-surface-800 mb-4">Create New Promotion</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Code</label><input type="text" placeholder="MYCODE" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 uppercase" /></div>
            <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Type</label><select className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none"><option>Percentage</option><option>Flat Amount</option></select></div>
            <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Discount Value</label><input type="number" placeholder="10" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
            <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Min. Order ($)</label><input type="number" placeholder="50" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
            <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Start Date</label><input type="date" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
            <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">End Date</label><input type="date" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
            <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Max Uses</label><input type="number" placeholder="500" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
            <div className="flex items-end"><button className="w-full px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold rounded-xl transition-colors">Create</button></div>
          </div>
        </motion.div>
      )}

      {/* Promotions List */}
      <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-surface-50/50 text-surface-500 font-semibold text-xs uppercase tracking-wider border-b border-surface-100">
              <th className="px-5 py-3">Code</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Discount</th>
              <th className="px-5 py-3">Usage</th>
              <th className="px-5 py-3">Valid Period</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100">
            {MOCK_PROMOTIONS.map(promo => (
              <tr key={promo.id} className="hover:bg-surface-50/50 group">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <Tag size={14} className="text-brand-500" />
                    <span className="font-mono font-bold text-surface-900">{promo.code}</span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className="flex items-center gap-1 text-surface-600">
                    {promo.type === 'percentage' ? <Percent size={12} /> : <DollarSign size={12} />}
                    {promo.type === 'percentage' ? 'Percentage' : 'Flat'}
                  </span>
                </td>
                <td className="px-5 py-3 font-semibold text-surface-800">
                  {promo.type === 'percentage' ? `${promo.discount}%` : `$${promo.discount}`}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-surface-100 rounded-full overflow-hidden max-w-[80px]">
                      <div className="h-full bg-brand-500 rounded-full" style={{ width: `${(promo.usedCount / promo.maxUses) * 100}%` }} />
                    </div>
                    <span className="text-xs text-surface-500">{promo.usedCount}/{promo.maxUses}</span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1 text-xs text-surface-500">
                    <Calendar size={12} /> {promo.startsAt} — {promo.expiresAt}
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${promo.active ? 'bg-emerald-100 text-emerald-700' : 'bg-surface-100 text-surface-400'}`}>
                    {promo.active ? 'Active' : 'Expired'}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 hover:bg-surface-100 rounded-lg" title="Copy Code"><Copy size={13} className="text-surface-400" /></button>
                    <button className="p-1.5 hover:bg-surface-100 rounded-lg" title="Edit"><Edit2 size={13} className="text-surface-400" /></button>
                    <button className="p-1.5 hover:bg-red-50 rounded-lg" title="Delete"><Trash2 size={13} className="text-red-400" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
