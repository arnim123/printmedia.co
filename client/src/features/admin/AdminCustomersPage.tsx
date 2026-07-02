// ============================================================
// PrintCraft Admin — Customers Management Page
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Download, Eye, Mail, MoreVertical, UserPlus, Filter } from 'lucide-react';
import { MOCK_CUSTOMERS } from '@/data/mockOrders';
import { formatCurrency, formatDate, getInitials } from '@/lib/utils';

export function AdminCustomersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const customers = MOCK_CUSTOMERS.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalRevenue = MOCK_CUSTOMERS.reduce((sum, c) => sum + c.totalSpent, 0);
  const totalOrders = MOCK_CUSTOMERS.reduce((sum, c) => sum + c.totalOrders, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Customers</h1>
          <p className="text-sm text-surface-500">{customers.length} registered customers</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-surface-200 hover:bg-surface-50 text-surface-700 text-sm font-semibold rounded-xl transition-colors">
            <Download size={16} /> Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
            <UserPlus size={16} /> Add Customer
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <p className="text-xs font-semibold text-surface-500 uppercase">Total Customers</p>
          <p className="text-2xl font-bold text-surface-900 mt-1">{MOCK_CUSTOMERS.length}</p>
          <p className="text-[10px] text-emerald-600 mt-1">↑ 12% from last month</p>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <p className="text-xs font-semibold text-surface-500 uppercase">Total Revenue</p>
          <p className="text-2xl font-bold text-surface-900 mt-1">{formatCurrency(totalRevenue)}</p>
          <p className="text-[10px] text-emerald-600 mt-1">↑ 8% from last month</p>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <p className="text-xs font-semibold text-surface-500 uppercase">Avg. Orders / Customer</p>
          <p className="text-2xl font-bold text-surface-900 mt-1">{(totalOrders / MOCK_CUSTOMERS.length).toFixed(1)}</p>
          <p className="text-[10px] text-surface-400 mt-1">Across all customers</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'active', 'inactive'] as const).map(status => (
            <button key={status} onClick={() => setStatusFilter(status)}
              className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-colors ${statusFilter === status ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-surface-600 border-surface-200'}`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-surface-50/50 text-surface-500 font-semibold text-xs uppercase tracking-wider border-b border-surface-100">
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Joined</th>
                <th className="px-5 py-3">Orders</th>
                <th className="px-5 py-3">Total Spent</th>
                <th className="px-5 py-3">Last Order</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100">
              {customers.map((customer, idx) => (
                <motion.tr
                  key={customer.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  className="hover:bg-surface-50/50 group"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {getInitials(customer.name)}
                      </div>
                      <div>
                        <p className="font-semibold text-surface-900">{customer.name}</p>
                        <p className="text-[10px] text-surface-400">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-surface-600">{formatDate(customer.joinedAt)}</td>
                  <td className="px-5 py-3 font-medium text-surface-800">{customer.totalOrders}</td>
                  <td className="px-5 py-3 font-semibold text-surface-900">{formatCurrency(customer.totalSpent)}</td>
                  <td className="px-5 py-3 text-surface-600">{formatDate(customer.lastOrderAt)}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${customer.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-surface-100 text-surface-400'}`}>
                      {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 hover:bg-surface-100 rounded-lg"><Eye size={14} className="text-surface-400" /></button>
                      <button className="p-1.5 hover:bg-surface-100 rounded-lg"><Mail size={14} className="text-surface-400" /></button>
                      <button className="p-1.5 hover:bg-surface-100 rounded-lg"><MoreVertical size={14} className="text-surface-400" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
