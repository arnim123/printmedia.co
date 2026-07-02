// ============================================================
// PrintCraft Platform — Admin Dashboard Page
// ============================================================

import { motion } from 'framer-motion';
import {
  TrendingUp, Users, ShoppingCart, DollarSign,
  ArrowUpRight, ArrowDownRight, Package, AlertCircle,
  MoreVertical, FileText
} from 'lucide-react';
import { MOCK_ORDERS, MOCK_CUSTOMERS } from '@/data/mockOrders';
import { formatCurrency, formatDate } from '@/lib/utils';

export function AdminDashboardPage() {
  const stats = [
    { label: 'Total Revenue', value: '$24,592.50', change: '+12.5%', trend: 'up', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Total Orders', value: '1,248', change: '+8.2%', trend: 'up', icon: ShoppingCart, color: 'text-brand-600', bg: 'bg-brand-100' },
    { label: 'Active Customers', value: '842', change: '+4.3%', trend: 'up', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Avg Order Value', value: '$84.50', change: '-2.1%', trend: 'down', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Dashboard Overview</h1>
          <p className="text-sm text-surface-500">Welcome back. Here's what's happening with your store today.</p>
        </div>
        <div className="flex gap-2">
          <select className="px-3 py-2 text-sm bg-white border border-surface-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>
          <button className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-lg transition-colors">
            Download Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-2xl border border-surface-200 p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon size={20} className={stat.color} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                stat.trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
              }`}>
                {stat.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {stat.change}
              </div>
            </div>
            <h3 className="text-sm font-semibold text-surface-500 mb-1">{stat.label}</h3>
            <p className="text-2xl font-bold text-surface-900">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-surface-200 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-surface-100">
            <h2 className="text-lg font-bold text-surface-900">Recent Orders</h2>
            <button className="text-sm text-brand-600 font-semibold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-surface-50/50 text-surface-500 font-semibold text-xs uppercase tracking-wider">
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Total</th>
                  <th className="px-5 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {MOCK_ORDERS.slice(0, 5).map(order => (
                  <tr key={order.id} className="hover:bg-surface-50/50">
                    <td className="px-5 py-3 font-mono font-medium text-surface-900">{order.orderNumber}</td>
                    <td className="px-5 py-3 text-surface-600">{order.customerName}</td>
                    <td className="px-5 py-3 text-surface-600">{formatDate(order.createdAt)}</td>
                    <td className="px-5 py-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' :
                        order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'printing' ? 'bg-purple-100 text-purple-700' :
                        order.status === 'shipped' ? 'bg-teal-100 text-teal-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right font-medium text-surface-900">{formatCurrency(order.total)}</td>
                    <td className="px-5 py-3 text-right">
                      <button className="p-1 hover:bg-surface-200 rounded text-surface-400 transition-colors"><MoreVertical size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Items & Top Customers */}
        <div className="space-y-6">
          {/* Action Items */}
          <div className="bg-white rounded-2xl border border-surface-200 p-5">
            <h2 className="text-lg font-bold text-surface-900 mb-4">Needs Attention</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100">
                <AlertCircle size={16} className="text-amber-500 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-amber-900">5 Orders Delayed</p>
                  <p className="text-xs text-amber-700 mt-0.5">Orders in printing queue for over 48 hours.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <FileText size={16} className="text-blue-500 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-blue-900">12 Files Need Review</p>
                  <p className="text-xs text-blue-700 mt-0.5">Customer uploaded artwork requires manual validation.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl border border-surface-200">
                <Package size={16} className="text-surface-500 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-surface-700">Low Stock Alert</p>
                  <p className="text-xs text-surface-500 mt-0.5">Premium Cotton 350gsm paper is running low.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Top Customers */}
          <div className="bg-white rounded-2xl border border-surface-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-surface-900">Top Customers</h2>
              <button className="text-sm text-brand-600 font-semibold hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {MOCK_CUSTOMERS.slice(0, 4).map(cust => (
                <div key={cust.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold">
                      {cust.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-surface-900">{cust.name}</p>
                      <p className="text-xs text-surface-500">{cust.totalOrders} orders</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-surface-700">{formatCurrency(cust.totalSpent)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
