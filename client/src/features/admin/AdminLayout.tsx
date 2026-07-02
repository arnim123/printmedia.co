// ============================================================
// PrintCraft Platform — Admin Layout
// ============================================================

import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Package, FolderTree, Palette, ShoppingCart, Users,
  DollarSign, Tag, FileText, BarChart3, Shield, Settings, ChevronLeft,
  Bell, Search, Menu, X, LogOut, ChevronRight,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const ADMIN_NAV = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
  { label: 'Products', icon: Package, path: '/admin/products' },
  { label: 'Categories', icon: FolderTree, path: '/admin/categories' },
  { label: 'Templates', icon: Palette, path: '/admin/templates' },
  { label: 'Orders', icon: ShoppingCart, path: '/admin/orders' },
  { label: 'Customers', icon: Users, path: '/admin/customers' },
  { label: 'Pricing', icon: DollarSign, path: '/admin/pricing' },
  { label: 'Promotions', icon: Tag, path: '/admin/promotions' },
  { label: 'Content', icon: FileText, path: '/admin/content' },
  { label: 'Reports', icon: BarChart3, path: '/admin/reports' },
  { label: 'User Roles', icon: Shield, path: '/admin/users' },
  { label: 'Settings', icon: Settings, path: '/admin/settings' },
];

export function AdminLayout() {
  const location = useLocation();
  const user = useAuthStore(s => s.user);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentPage = ADMIN_NAV.find(n => n.path === location.pathname) || ADMIN_NAV[0];

  return (
    <div className="h-screen flex bg-surface-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`hidden lg:flex flex-col bg-surface-900 text-white transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'} flex-shrink-0`}>
        {/* Logo */}
        <div className={`flex items-center h-16 px-4 border-b border-surface-800 ${collapsed ? 'justify-center' : 'justify-between'}`}>
          {!collapsed && (
            <Link to="/admin" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <span className="text-white text-xs font-bold">P</span>
              </div>
              <span className="text-sm font-bold">PrintCraft Admin</span>
            </Link>
          )}
          <button onClick={() => setCollapsed(!collapsed)} className="p-1.5 hover:bg-surface-800 rounded-lg transition-colors">
            <ChevronLeft size={16} className={`transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
          {ADMIN_NAV.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive ? 'bg-brand-600 text-white' : 'text-surface-400 hover:text-white hover:bg-surface-800'
                } ${collapsed ? 'justify-center' : ''}`}
                title={collapsed ? item.label : undefined}
              >
                <item.icon size={18} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Back to Store */}
        <div className="p-3 border-t border-surface-800">
          <Link to="/" className={`flex items-center gap-2 px-3 py-2.5 text-xs text-surface-400 hover:text-white rounded-lg hover:bg-surface-800 transition-colors ${collapsed ? 'justify-center' : ''}`}>
            <LogOut size={16} />
            {!collapsed && <span>Back to Store</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="lg:hidden fixed inset-0 bg-black/40 z-40" onClick={() => setMobileOpen(false)} />
            <motion.aside initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }} className="lg:hidden fixed left-0 top-0 bottom-0 w-60 bg-surface-900 z-50 overflow-y-auto">
              <div className="flex items-center justify-between h-16 px-4 border-b border-surface-800">
                <span className="text-white text-sm font-bold">Admin Panel</span>
                <button onClick={() => setMobileOpen(false)} className="p-1.5 text-surface-400 hover:text-white"><X size={18} /></button>
              </div>
              <nav className="py-3 px-2 space-y-0.5">
                {ADMIN_NAV.map(item => (
                  <Link key={item.path} to={item.path} onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${location.pathname === item.path ? 'bg-brand-600 text-white' : 'text-surface-400 hover:text-white hover:bg-surface-800'}`}>
                    <item.icon size={18} /><span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-surface-200 flex items-center justify-between px-4 sm:px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 hover:bg-surface-50 rounded-lg"><Menu size={20} /></button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-surface-400">
              <Link to="/admin" className="hover:text-brand-600">Admin</Link>
              <ChevronRight size={12} />
              <span className="text-surface-700 font-medium">{currentPage.label}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-surface-50 rounded-lg text-surface-400 relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
                <span className="text-white text-xs font-bold">{user?.name?.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <span className="hidden sm:block text-sm font-medium text-surface-700">{user?.name}</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
