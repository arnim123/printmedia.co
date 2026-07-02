// ============================================================
// PrintCraft Admin — Orders Management Page
// ============================================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, Download, Eye, MoreVertical, Truck,
  ChevronDown, ChevronUp, Printer, X, Check,
} from 'lucide-react';
import { MOCK_ORDERS, ORDER_STATUS_CONFIG } from '@/data/mockOrders';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';

type StatusFilter = 'all' | 'pending' | 'processing' | 'printing' | 'shipped' | 'delivered' | 'cancelled';

export function AdminOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const statuses: StatusFilter[] = ['all', 'pending', 'processing', 'printing', 'shipped', 'delivered', 'cancelled'];

  const orders = MOCK_ORDERS.filter(o => {
    const matchSearch = o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Orders</h1>
          <p className="text-sm text-surface-500">{orders.length} orders total</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-surface-200 hover:bg-surface-50 text-surface-700 text-sm font-semibold rounded-xl transition-colors">
          <Download size={16} /> Export CSV
        </button>
      </div>

      {/* Status Tabs */}
      <div className="flex gap-2 flex-wrap">
        {statuses.map(status => {
          const count = status === 'all' ? MOCK_ORDERS.length : MOCK_ORDERS.filter(o => o.status === status).length;
          const config = status !== 'all' ? ORDER_STATUS_CONFIG[status] : null;
          return (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors ${
                statusFilter === status ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-surface-600 border-surface-200 hover:border-surface-300'
              }`}
            >
              {status === 'all' ? 'All' : config?.label}
              <span className={`px-1.5 py-0.5 rounded-full text-[9px] ${statusFilter === status ? 'bg-white/20 text-white' : 'bg-surface-100 text-surface-500'}`}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
        <input
          type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search by order number or customer..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-surface-50/50 text-surface-500 font-semibold text-xs uppercase tracking-wider border-b border-surface-100">
              <th className="px-5 py-3 w-8"></th>
              <th className="px-5 py-3">Order</th>
              <th className="px-5 py-3">Customer</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Items</th>
              <th className="px-5 py-3">Total</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100">
            {orders.map(order => {
              const config = ORDER_STATUS_CONFIG[order.status];
              const isExpanded = expandedOrder === order.id;
              return (
                <motion.tr
                  key={order.id}
                  layout
                  className="hover:bg-surface-50/50 cursor-pointer"
                  onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                >
                  <td className="px-5 py-3">
                    {isExpanded ? <ChevronUp size={14} className="text-surface-400" /> : <ChevronDown size={14} className="text-surface-400" />}
                  </td>
                  <td className="px-5 py-3 font-mono font-medium text-surface-900">{order.orderNumber}</td>
                  <td className="px-5 py-3">
                    <div>
                      <p className="font-medium text-surface-800">{order.customerName}</p>
                      <p className="text-[10px] text-surface-400">{order.customerEmail}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-surface-600">{formatDate(order.createdAt)}</td>
                  <td className="px-5 py-3 text-surface-600">{order.items.length} item{order.items.length > 1 ? 's' : ''}</td>
                  <td className="px-5 py-3 font-semibold text-surface-900">{formatCurrency(order.total)}</td>
                  <td className="px-5 py-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold" style={{ color: config.color, background: config.bgColor }}>{config.label}</span>
                  </td>
                  <td className="px-5 py-3 text-right" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 hover:bg-surface-100 rounded-lg" title="View"><Eye size={14} className="text-surface-400" /></button>
                      <button className="p-1.5 hover:bg-surface-100 rounded-lg" title="Print"><Printer size={14} className="text-surface-400" /></button>
                      <button className="p-1.5 hover:bg-surface-100 rounded-lg" title="More"><MoreVertical size={14} className="text-surface-400" /></button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>

        {/* Expanded order details render in a separate section below table for simplicity */}
        <AnimatePresence>
          {expandedOrder && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-surface-100 bg-surface-50/30 overflow-hidden"
            >
              {(() => {
                const order = MOCK_ORDERS.find(o => o.id === expandedOrder);
                if (!order) return null;
                return (
                  <div className="p-6 grid sm:grid-cols-3 gap-6">
                    <div>
                      <h4 className="text-xs font-bold text-surface-500 uppercase mb-2">Order Items</h4>
                      {order.items.map(item => (
                        <div key={item.id} className="mb-2 pb-2 border-b border-surface-100 last:border-0">
                          <p className="text-sm font-medium text-surface-800">{item.productName}</p>
                          <p className="text-[10px] text-surface-400">{item.size} • {item.paper} • Qty: {item.quantity}</p>
                          <p className="text-xs font-semibold text-surface-700 mt-0.5">{formatCurrency(item.total)}</p>
                        </div>
                      ))}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-surface-500 uppercase mb-2">Shipping</h4>
                      <p className="text-sm text-surface-700">{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
                      <p className="text-xs text-surface-500">{order.shippingAddress.line1}</p>
                      <p className="text-xs text-surface-500">{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
                      {order.trackingNumber && (
                        <p className="text-xs text-brand-600 font-semibold mt-2">Tracking: {order.trackingNumber}</p>
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-surface-500 uppercase mb-2">Payment Summary</h4>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between"><span className="text-surface-500">Subtotal</span><span className="text-surface-700">{formatCurrency(order.subtotal)}</span></div>
                        <div className="flex justify-between"><span className="text-surface-500">Tax</span><span className="text-surface-700">{formatCurrency(order.tax)}</span></div>
                        <div className="flex justify-between"><span className="text-surface-500">Shipping</span><span className="text-surface-700">{formatCurrency(order.shipping)}</span></div>
                        {order.discount > 0 && <div className="flex justify-between"><span className="text-emerald-600">Discount</span><span className="text-emerald-600">-{formatCurrency(order.discount)}</span></div>}
                        <div className="flex justify-between font-bold pt-1 border-t border-surface-200"><span className="text-surface-800">Total</span><span className="text-surface-900">{formatCurrency(order.total)}</span></div>
                      </div>
                      <p className="text-[10px] text-surface-400 mt-2">Paid via {order.paymentMethod}</p>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
