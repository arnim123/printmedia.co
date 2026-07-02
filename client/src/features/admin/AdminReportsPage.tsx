// ============================================================
// PrintCraft Admin — Reports & Analytics Page
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, TrendingUp, TrendingDown, DollarSign, ShoppingCart,
  Users, Package, Download, Calendar, ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

const MONTHLY_DATA = [
  { month: 'Jan', revenue: 12400, orders: 145 },
  { month: 'Feb', revenue: 15200, orders: 178 },
  { month: 'Mar', revenue: 18900, orders: 201 },
  { month: 'Apr', revenue: 16800, orders: 189 },
  { month: 'May', revenue: 21300, orders: 234 },
  { month: 'Jun', revenue: 24600, orders: 267 },
];

const TOP_PRODUCTS = [
  { name: 'Business Cards', revenue: 8420, orders: 324, share: 34 },
  { name: 'Flyers', revenue: 5890, orders: 198, share: 24 },
  { name: 'Stickers', revenue: 3240, orders: 456, share: 13 },
  { name: 'Brochures', revenue: 2980, orders: 87, share: 12 },
  { name: 'T-Shirts', revenue: 2340, orders: 42, share: 10 },
  { name: 'Banners', revenue: 1720, orders: 23, share: 7 },
];

const TRAFFIC_SOURCES = [
  { source: 'Direct', visitors: 4230, conversion: '3.2%', color: 'bg-brand-500' },
  { source: 'Google Search', visitors: 3120, conversion: '2.8%', color: 'bg-emerald-500' },
  { source: 'Social Media', visitors: 1890, conversion: '1.9%', color: 'bg-purple-500' },
  { source: 'Email', visitors: 1240, conversion: '4.5%', color: 'bg-amber-500' },
  { source: 'Referral', visitors: 780, conversion: '3.7%', color: 'bg-pink-500' },
];

export function AdminReportsPage() {
  const [period, setPeriod] = useState('6months');
  const maxRevenue = Math.max(...MONTHLY_DATA.map(d => d.revenue));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Reports & Analytics</h1>
          <p className="text-sm text-surface-500">Track performance and trends across your store</p>
        </div>
        <div className="flex gap-2">
          <select value={period} onChange={e => setPeriod(e.target.value)} className="px-3 py-2 bg-white border border-surface-200 rounded-xl text-sm focus:outline-none">
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="6months">Last 6 Months</option>
            <option value="year">This Year</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-surface-200 hover:bg-surface-50 text-surface-700 text-sm font-semibold rounded-xl transition-colors">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: formatCurrency(109200), change: '+12.5%', up: true, icon: DollarSign, bg: 'bg-emerald-100', fg: 'text-emerald-600' },
          { label: 'Total Orders', value: '1,214', change: '+8.2%', up: true, icon: ShoppingCart, bg: 'bg-brand-100', fg: 'text-brand-600' },
          { label: 'New Customers', value: '342', change: '+15.3%', up: true, icon: Users, bg: 'bg-purple-100', fg: 'text-purple-600' },
          { label: 'Avg. Order Value', value: formatCurrency(89.95), change: '-2.1%', up: false, icon: Package, bg: 'bg-amber-100', fg: 'text-amber-600' },
        ].map((kpi, idx) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} className="bg-white rounded-2xl border border-surface-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center`}><kpi.icon size={20} className={kpi.fg} /></div>
              <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${kpi.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                {kpi.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{kpi.change}
              </span>
            </div>
            <p className="text-xs font-semibold text-surface-500">{kpi.label}</p>
            <p className="text-2xl font-bold text-surface-900 mt-1">{kpi.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart (CSS bar chart) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-surface-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-surface-900">Revenue Overview</h3>
            <div className="flex items-center gap-3 text-xs text-surface-400">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-brand-500"></span> Revenue</span>
            </div>
          </div>
          <div className="flex items-end gap-3 h-48">
            {MONTHLY_DATA.map(data => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] font-bold text-surface-700">{formatCurrency(data.revenue)}</span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(data.revenue / maxRevenue) * 100}%` }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="w-full bg-gradient-to-t from-brand-600 to-brand-400 rounded-t-lg min-h-[4px]"
                />
                <span className="text-[10px] text-surface-400 font-medium mt-1">{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white rounded-2xl border border-surface-200 p-6">
          <h3 className="text-lg font-bold text-surface-900 mb-4">Traffic Sources</h3>
          <div className="space-y-4">
            {TRAFFIC_SOURCES.map(src => {
              const totalVisitors = TRAFFIC_SOURCES.reduce((s, t) => s + t.visitors, 0);
              const percentage = ((src.visitors / totalVisitors) * 100).toFixed(0);
              return (
                <div key={src.source}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-surface-700">{src.source}</span>
                    <span className="text-xs text-surface-500">{src.visitors.toLocaleString()} visits</span>
                  </div>
                  <div className="h-2 bg-surface-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${percentage}%` }} transition={{ duration: 0.6 }} className={`h-full ${src.color} rounded-full`} />
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-[10px] text-surface-400">{percentage}% of traffic</span>
                    <span className="text-[10px] text-surface-500">Conv: {src.conversion}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-surface-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-surface-900">Top Products by Revenue</h3>
        </div>
        <table className="w-full text-sm text-left">
          <thead><tr className="bg-surface-50/50 text-surface-500 font-semibold text-xs uppercase tracking-wider border-b border-surface-100"><th className="px-5 py-3">#</th><th className="px-5 py-3">Product</th><th className="px-5 py-3">Revenue</th><th className="px-5 py-3">Orders</th><th className="px-5 py-3">Share</th></tr></thead>
          <tbody className="divide-y divide-surface-100">
            {TOP_PRODUCTS.map((product, idx) => (
              <tr key={product.name} className="hover:bg-surface-50/50">
                <td className="px-5 py-3 text-surface-400 font-medium">{idx + 1}</td>
                <td className="px-5 py-3 font-semibold text-surface-800">{product.name}</td>
                <td className="px-5 py-3 font-bold text-surface-900">{formatCurrency(product.revenue)}</td>
                <td className="px-5 py-3 text-surface-600">{product.orders}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-surface-100 rounded-full overflow-hidden max-w-[100px]">
                      <div className="h-full bg-brand-500 rounded-full" style={{ width: `${product.share}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-surface-600">{product.share}%</span>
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
