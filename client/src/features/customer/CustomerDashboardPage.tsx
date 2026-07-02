// ============================================================
// PrintCraft Platform — Customer Dashboard Page
// ============================================================

import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Package, Heart, Upload, MapPin, FileText, User, RefreshCw,
  ChevronRight, Eye, Download, Edit2, Trash2, Plus, RotateCcw,
  ExternalLink, Star, Clock, Palette, Check,
} from 'lucide-react';
import { MOCK_ORDERS, MOCK_SAVED_DESIGNS, MOCK_UPLOADED_FILES, MOCK_INVOICES, MOCK_ADDRESSES, ORDER_STATUS_CONFIG } from '@/data/mockOrders';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency, formatDate } from '@/lib/utils';

type Tab = 'orders' | 'designs' | 'files' | 'addresses' | 'invoices' | 'profile' | 'reorder';

const TABS: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: 'orders', label: 'Orders', icon: Package },
  { key: 'designs', label: 'Saved Designs', icon: Heart },
  { key: 'files', label: 'Uploaded Files', icon: Upload },
  { key: 'addresses', label: 'Addresses', icon: MapPin },
  { key: 'invoices', label: 'Invoices', icon: FileText },
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'reorder', label: 'Reorder', icon: RefreshCw },
];

export function CustomerDashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const user = useAuthStore(s => s.user);
  const tabParam = (searchParams.get('tab') as Tab) || 'orders';
  const [activeTab, setActiveTab] = useState<Tab>(tabParam);

  const switchTab = (tab: Tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  return (
    <div className="min-h-screen bg-surface-50">
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-surface-400">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-surface-700 font-medium">My Account</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg">
            <span className="text-white text-lg font-bold">{user?.name?.split(' ').map(n => n[0]).join('')}</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-surface-900">{user?.name}</h1>
            <p className="text-sm text-surface-400">{user?.email}</p>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-52 flex-shrink-0">
            <nav className="sticky top-24 space-y-0.5">
              {TABS.map(tab => (
                <button
                  key={tab.key}
                  onClick={() => switchTab(tab.key)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab.key ? 'bg-brand-50 text-brand-700' : 'text-surface-500 hover:bg-surface-100 hover:text-surface-700'
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Mobile tabs */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 w-full scrollbar-hide -mt-2 mb-4">
            {TABS.map(tab => (
              <button key={tab.key} onClick={() => switchTab(tab.key)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full border transition-colors ${
                  activeTab === tab.key ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-surface-600 border-surface-200'
                }`}>
                <tab.icon size={14} />{tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-surface-900 mb-6">My Orders</h2>
                <div className="space-y-4">
                  {MOCK_ORDERS.map(order => {
                    const statusConfig = ORDER_STATUS_CONFIG[order.status];
                    return (
                      <div key={order.id} className="bg-white rounded-2xl border border-surface-200 p-5 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-surface-800 font-mono">{order.orderNumber}</span>
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold" style={{ color: statusConfig.color, background: statusConfig.bgColor }}>{statusConfig.label}</span>
                          </div>
                          <span className="text-xs text-surface-400">{formatDate(order.createdAt)}</span>
                        </div>
                        <div className="space-y-1.5 mb-3">
                          {order.items.map(item => (
                            <div key={item.id} className="flex justify-between text-sm">
                              <span className="text-surface-600">{item.productName} <span className="text-surface-400">× {item.quantity}</span></span>
                              <span className="font-medium text-surface-700">{formatCurrency(item.total)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-surface-100">
                          <span className="text-sm font-bold text-surface-800">Total: {formatCurrency(order.total)}</span>
                          <div className="flex gap-2">
                            {order.trackingNumber && (
                              <button className="text-xs text-brand-600 font-semibold hover:underline flex items-center gap-1"><ExternalLink size={12} />Track</button>
                            )}
                            <button onClick={() => switchTab('reorder')} className="text-xs text-surface-500 font-semibold hover:text-brand-600 flex items-center gap-1"><RotateCcw size={12} />Reorder</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* SAVED DESIGNS TAB */}
            {activeTab === 'designs' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-surface-900 mb-6">Saved Designs</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {MOCK_SAVED_DESIGNS.map(design => (
                    <div key={design.id} className="bg-white rounded-2xl border border-surface-200 overflow-hidden hover:shadow-lg transition-shadow group">
                      <div className="aspect-[4/3] relative" style={{ background: `linear-gradient(135deg, ${design.colors[0]}20, ${design.colors[1]}30)` }}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: `${design.colors[0]}30` }}>
                            <Palette size={28} style={{ color: design.colors[0] }} />
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 flex items-center justify-center gap-2 transition-all opacity-0 group-hover:opacity-100">
                          <button onClick={() => navigate('/editor')} className="p-2.5 bg-white rounded-xl shadow-lg hover:bg-surface-50 transition-colors"><Edit2 size={14} /></button>
                          <button className="p-2.5 bg-white rounded-xl shadow-lg hover:bg-surface-50 transition-colors"><Trash2 size={14} className="text-red-500" /></button>
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="text-sm font-bold text-surface-800 truncate">{design.name}</h4>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-[10px] text-surface-400">{design.productName}</span>
                          <span className="text-[10px] text-surface-400 flex items-center gap-1"><Clock size={10} />{formatDate(design.updatedAt)}</span>
                        </div>
                        <div className="flex gap-1 mt-2">
                          {design.colors.map((c, i) => <div key={i} className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ background: c }} />)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* UPLOADED FILES TAB */}
            {activeTab === 'files' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-surface-900">Uploaded Files</h2>
                  <Link to="/upload" className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-xs font-semibold rounded-xl hover:bg-brand-700 transition-colors"><Upload size={14} />Upload New</Link>
                </div>
                <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead><tr className="border-b border-surface-100 bg-surface-50/50"><th className="text-left px-5 py-3 font-semibold text-surface-500 text-xs">File</th><th className="text-left px-5 py-3 font-semibold text-surface-500 text-xs">Format</th><th className="text-left px-5 py-3 font-semibold text-surface-500 text-xs">Resolution</th><th className="text-left px-5 py-3 font-semibold text-surface-500 text-xs">Status</th><th className="px-5 py-3"></th></tr></thead>
                    <tbody>
                      {MOCK_UPLOADED_FILES.map(file => (
                        <tr key={file.id} className="border-b border-surface-50 last:border-0 hover:bg-surface-50/50">
                          <td className="px-5 py-3"><div><p className="font-medium text-surface-800 text-xs">{file.name}</p><p className="text-[10px] text-surface-400">{file.size} • {formatDate(file.uploadedAt)}</p></div></td>
                          <td className="px-5 py-3 text-xs text-surface-600">{file.format}</td>
                          <td className="px-5 py-3 text-xs text-surface-600">{file.resolution}</td>
                          <td className="px-5 py-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${file.status === 'validated' ? 'bg-emerald-100 text-emerald-700' : file.status === 'needs-review' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                              {file.status === 'validated' ? 'Validated' : file.status === 'needs-review' ? 'Needs Review' : 'Rejected'}
                            </span>
                          </td>
                          <td className="px-5 py-3"><button className="p-1.5 hover:bg-surface-100 rounded-lg"><Download size={14} className="text-surface-400" /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-surface-900">Saved Addresses</h2>
                  <button className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-xs font-semibold rounded-xl hover:bg-brand-700 transition-colors"><Plus size={14} />Add Address</button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {MOCK_ADDRESSES.map(addr => (
                    <div key={addr.id} className="bg-white rounded-2xl border border-surface-200 p-5 relative group">
                      {addr.isDefault && <span className="absolute top-3 right-3 text-[9px] font-bold bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full">DEFAULT</span>}
                      <h4 className="text-sm font-bold text-surface-800 mb-2 flex items-center gap-2"><MapPin size={14} className="text-brand-500" />{addr.label}</h4>
                      <p className="text-xs text-surface-600">{addr.firstName} {addr.lastName}</p>
                      {addr.company && <p className="text-xs text-surface-400">{addr.company}</p>}
                      <p className="text-xs text-surface-400">{addr.line1}</p>
                      {addr.line2 && <p className="text-xs text-surface-400">{addr.line2}</p>}
                      <p className="text-xs text-surface-400">{addr.city}, {addr.state} {addr.zip}</p>
                      <p className="text-xs text-surface-400 mt-1">{addr.phone}</p>
                      <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="text-xs text-brand-600 font-semibold hover:underline">Edit</button>
                        <button className="text-xs text-red-500 font-semibold hover:underline">Delete</button>
                        {!addr.isDefault && <button className="text-xs text-surface-500 font-semibold hover:underline">Set Default</button>}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* INVOICES TAB */}
            {activeTab === 'invoices' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-surface-900 mb-6">Invoices</h2>
                <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead><tr className="border-b border-surface-100 bg-surface-50/50"><th className="text-left px-5 py-3 text-xs font-semibold text-surface-500">Invoice #</th><th className="text-left px-5 py-3 text-xs font-semibold text-surface-500">Date</th><th className="text-left px-5 py-3 text-xs font-semibold text-surface-500">Amount</th><th className="text-left px-5 py-3 text-xs font-semibold text-surface-500">Status</th><th className="px-5 py-3"></th></tr></thead>
                    <tbody>
                      {MOCK_INVOICES.map(inv => (
                        <tr key={inv.id} className="border-b border-surface-50 last:border-0 hover:bg-surface-50/50">
                          <td className="px-5 py-3 font-mono text-xs font-semibold text-surface-800">{inv.invoiceNumber}</td>
                          <td className="px-5 py-3 text-xs text-surface-600">{formatDate(inv.issuedAt)}</td>
                          <td className="px-5 py-3 text-xs font-semibold text-surface-800">{formatCurrency(inv.amount)}</td>
                          <td className="px-5 py-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${inv.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : inv.status === 'unpaid' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                              {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-5 py-3"><button className="flex items-center gap-1 text-xs text-brand-600 font-semibold hover:underline"><Download size={12} />PDF</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-surface-900 mb-6">Profile Settings</h2>
                <div className="bg-white rounded-2xl border border-surface-200 p-6 max-w-2xl space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Full Name</label><input defaultValue={user?.name} className="w-full px-4 py-3 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                    <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Email</label><input defaultValue={user?.email} className="w-full px-4 py-3 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                    <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Phone</label><input defaultValue={user?.phone} className="w-full px-4 py-3 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                    <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Company</label><input defaultValue={user?.company} className="w-full px-4 py-3 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                  </div>
                  <div className="border-t border-surface-100 pt-6">
                    <h3 className="text-sm font-bold text-surface-800 mb-4">Change Password</h3>
                    <div className="space-y-4 max-w-sm">
                      <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Current Password</label><input type="password" className="w-full px-4 py-3 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                      <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">New Password</label><input type="password" className="w-full px-4 py-3 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                    </div>
                  </div>
                  <div className="border-t border-surface-100 pt-6">
                    <h3 className="text-sm font-bold text-surface-800 mb-4">Notification Preferences</h3>
                    <div className="space-y-3">
                      {['Order status updates', 'Promotional emails', 'New template notifications', 'Product announcements'].map(pref => (
                        <label key={pref} className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500/20" />
                          <span className="text-sm text-surface-600">{pref}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <button className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold rounded-xl transition-colors">Save Changes</button>
                </div>
              </motion.div>
            )}

            {/* REORDER TAB */}
            {activeTab === 'reorder' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-surface-900 mb-2">Quick Reorder</h2>
                <p className="text-sm text-surface-400 mb-6">Reorder from your past orders with one click</p>
                <div className="space-y-3">
                  {MOCK_ORDERS.filter(o => o.status === 'delivered' || o.status === 'shipped').map(order => (
                    <div key={order.id} className="bg-white rounded-2xl border border-surface-200 p-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-bold text-surface-800 font-mono">{order.orderNumber}</span>
                        <span className="text-xs text-surface-400">{formatDate(order.createdAt)}</span>
                      </div>
                      {order.items.map(item => (
                        <div key={item.id} className="flex items-center justify-between py-2">
                          <div><p className="text-sm text-surface-700">{item.productName}</p><p className="text-[10px] text-surface-400">{item.size} • {item.paper} • Qty {item.quantity}</p></div>
                          <button onClick={() => navigate(`/configure?product=${item.productSlug}`)}
                            className="px-4 py-2 bg-brand-50 text-brand-700 text-xs font-semibold rounded-lg hover:bg-brand-100 transition-colors flex items-center gap-1">
                            <RotateCcw size={12} />Reorder
                          </button>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
