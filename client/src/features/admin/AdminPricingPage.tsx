// ============================================================
// PrintCraft Admin — Pricing Management Page
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Edit2, Plus, Save, Info, TrendingUp, Percent } from 'lucide-react';
import { STOREFRONT_PRODUCTS } from '@/data/mockProducts';
import { formatCurrency } from '@/lib/utils';

const PAPER_COSTS = [
  { name: 'Standard Uncoated', gsm: 170, costPerUnit: 0.02, markup: '300%' },
  { name: 'Premium Glossy', gsm: 300, costPerUnit: 0.04, markup: '250%' },
  { name: 'Premium Matte', gsm: 350, costPerUnit: 0.05, markup: '220%' },
  { name: 'Recycled', gsm: 250, costPerUnit: 0.03, markup: '300%' },
  { name: 'Cotton 350gsm', gsm: 350, costPerUnit: 0.06, markup: '167%' },
  { name: 'Linen Textured', gsm: 300, costPerUnit: 0.07, markup: '143%' },
];

const FINISH_COSTS = [
  { name: 'No Finish', cost: 0.00 },
  { name: 'Gloss UV', cost: 0.02 },
  { name: 'Matte Lamination', cost: 0.03 },
  { name: 'Soft Touch', cost: 0.05 },
  { name: 'Spot UV', cost: 0.08 },
  { name: 'Foil Stamping', cost: 0.15 },
];

export function AdminPricingPage() {
  const [editingProduct, setEditingProduct] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Pricing</h1>
          <p className="text-sm text-surface-500">Manage product pricing, paper costs, and finish surcharges</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
          <Save size={16} /> Save All Changes
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Product Base Pricing */}
        <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-surface-100 bg-surface-50/50 flex items-center justify-between">
            <h3 className="text-sm font-bold text-surface-800 flex items-center gap-2"><DollarSign size={16} className="text-brand-500" /> Product Base Prices</h3>
          </div>
          <div className="divide-y divide-surface-100">
            {STOREFRONT_PRODUCTS.slice(0, 8).map(product => (
              <div key={product.id} className="flex items-center justify-between px-5 py-3 hover:bg-surface-50/50 group">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{product.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-surface-800">{product.name}</p>
                    <p className="text-[10px] text-surface-400">Min qty: {product.minQuantity}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-surface-800">{formatCurrency(product.basePrice)}</span>
                  <button className="p-1.5 hover:bg-surface-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit2 size={13} className="text-surface-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Volume Pricing Example */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-surface-100 bg-surface-50/50">
              <h3 className="text-sm font-bold text-surface-800 flex items-center gap-2"><TrendingUp size={16} className="text-emerald-500" /> Volume Pricing Tiers</h3>
              <p className="text-[10px] text-surface-400 mt-1">Example: Business Cards</p>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface-50/30 text-xs uppercase text-surface-500 font-semibold">
                  <th className="px-5 py-2 text-left">Quantity Range</th>
                  <th className="px-5 py-2 text-left">Price per Unit</th>
                  <th className="px-5 py-2 text-left">Discount</th>
                  <th className="px-5 py-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {[
                  { range: '50 – 99', price: '$0.18', discount: '—' },
                  { range: '100 – 249', price: '$0.14', discount: '22%' },
                  { range: '250 – 499', price: '$0.11', discount: '39%' },
                  { range: '500 – 999', price: '$0.08', discount: '56%' },
                  { range: '1,000+', price: '$0.06', discount: '67%' },
                ].map(tier => (
                  <tr key={tier.range} className="hover:bg-surface-50/50 group">
                    <td className="px-5 py-2.5 text-surface-700">{tier.range}</td>
                    <td className="px-5 py-2.5 font-semibold text-surface-800">{tier.price}</td>
                    <td className="px-5 py-2.5">{tier.discount !== '—' ? <span className="text-emerald-600 font-semibold">{tier.discount}</span> : <span className="text-surface-300">{tier.discount}</span>}</td>
                    <td className="px-5 py-2.5"><button className="p-1 opacity-0 group-hover:opacity-100"><Edit2 size={12} className="text-surface-400" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-5 py-3 border-t border-surface-100">
              <button className="text-xs text-brand-600 font-semibold hover:underline flex items-center gap-1"><Plus size={12} /> Add Tier</button>
            </div>
          </div>
        </div>
      </div>

      {/* Paper & Finish Costs */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-surface-100 bg-surface-50/50">
            <h3 className="text-sm font-bold text-surface-800">Paper Stock Costs</h3>
          </div>
          <table className="w-full text-sm">
            <thead><tr className="bg-surface-50/30 text-xs uppercase text-surface-500 font-semibold"><th className="px-5 py-2 text-left">Paper Type</th><th className="px-5 py-2">GSM</th><th className="px-5 py-2">Cost/Unit</th><th className="px-5 py-2">Markup</th></tr></thead>
            <tbody className="divide-y divide-surface-100">
              {PAPER_COSTS.map(paper => (
                <tr key={paper.name} className="hover:bg-surface-50/50">
                  <td className="px-5 py-2.5 font-medium text-surface-800">{paper.name}</td>
                  <td className="px-5 py-2.5 text-center text-surface-600">{paper.gsm}</td>
                  <td className="px-5 py-2.5 text-center font-semibold text-surface-800">{formatCurrency(paper.costPerUnit)}</td>
                  <td className="px-5 py-2.5 text-center"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold">{paper.markup}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-surface-100 bg-surface-50/50">
            <h3 className="text-sm font-bold text-surface-800">Finish Surcharges</h3>
          </div>
          <table className="w-full text-sm">
            <thead><tr className="bg-surface-50/30 text-xs uppercase text-surface-500 font-semibold"><th className="px-5 py-2 text-left">Finish Type</th><th className="px-5 py-2">Cost/Unit</th><th className="px-5 py-2"></th></tr></thead>
            <tbody className="divide-y divide-surface-100">
              {FINISH_COSTS.map(finish => (
                <tr key={finish.name} className="hover:bg-surface-50/50 group">
                  <td className="px-5 py-2.5 font-medium text-surface-800">{finish.name}</td>
                  <td className="px-5 py-2.5 text-center font-semibold text-surface-800">{finish.cost === 0 ? '—' : formatCurrency(finish.cost)}</td>
                  <td className="px-5 py-2.5 text-right"><button className="p-1 opacity-0 group-hover:opacity-100"><Edit2 size={12} className="text-surface-400" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
