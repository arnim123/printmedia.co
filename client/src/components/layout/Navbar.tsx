// ============================================================
// PrintCraft Platform — Navbar Component
// ============================================================

import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ShoppingCart, User, Menu, X, ChevronDown,
  Package, LogOut, Settings, LayoutDashboard, Heart, LogIn,
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';

const NAV_LINKS = [
  { label: 'Products', href: '/catalog', hasDropdown: true },
];

const PRODUCT_CATEGORIES = [
  { name: 'Business Cards', slug: 'business-cards', icon: '💼' },
  { name: 'Flyers', slug: 'flyers', icon: '📄' },
  { name: 'Brochures', slug: 'brochures', icon: '📖' },
  { name: 'Postcards', slug: 'postcards', icon: '✉️' },
  { name: 'Stickers', slug: 'stickers', icon: '⭐' },
  { name: 'Banners', slug: 'banners', icon: '🏳️' },
  { name: 'Invitations', slug: 'invitations', icon: '🎉' },
  { name: 'T-Shirts', slug: 't-shirts', icon: '👕' },
  { name: 'Labels', slug: 'labels', icon: '🏷️' },
  { name: 'All Products', slug: '', icon: '📦' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [productDropdown, setProductDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const itemCount = useCartStore(s => s.getItemCount());
  const user = useAuthStore(s => s.user);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-surface-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-sm">
                <span className="text-white text-sm font-bold">P</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold text-surface-900">Print</span>
                <span className="text-lg font-bold text-brand-600">Craft</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map(link => (
                <div key={link.label} className="relative"
                  onMouseEnter={() => link.hasDropdown && setProductDropdown(true)}
                  onMouseLeave={() => link.hasDropdown && setProductDropdown(false)}
                >
                  <Link
                    to={link.href}
                    className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      location.pathname === link.href
                        ? 'text-brand-600 bg-brand-50'
                        : 'text-surface-600 hover:text-surface-900 hover:bg-surface-50'
                    }`}
                  >
                    {link.label}
                    {link.hasDropdown && <ChevronDown size={14} className={`transition-transform ${productDropdown ? 'rotate-180' : ''}`} />}
                  </Link>

                  {/* Products Mega Menu */}
                  {link.hasDropdown && (
                    <AnimatePresence>
                      {productDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-1 w-[420px] bg-white rounded-2xl shadow-modal border border-surface-200 p-4 grid grid-cols-2 gap-1"
                        >
                          {PRODUCT_CATEGORIES.map(cat => (
                            <Link
                              key={cat.slug}
                              to={cat.slug ? `/product/${cat.slug}` : '/catalog'}
                              onClick={() => setProductDropdown(false)}
                              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-surface-50 transition-colors group"
                            >
                              <span className="text-lg">{cat.icon}</span>
                              <span className="text-sm font-medium text-surface-700 group-hover:text-brand-600 transition-colors">{cat.name}</span>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-lg text-surface-500 hover:text-surface-900 hover:bg-surface-50 transition-colors"
              >
                <Search size={20} />
              </button>

              {/* Favorites */}
              <Link
                to="/account?tab=designs"
                className="p-2 rounded-lg text-surface-500 hover:text-surface-900 hover:bg-surface-50 transition-colors"
                title="Favorites"
              >
                <Heart size={20} />
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2 rounded-lg text-surface-500 hover:text-surface-900 hover:bg-surface-50 transition-colors"
              >
                <ShoppingCart size={20} />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {itemCount > 99 ? '99+' : itemCount}
                  </motion.span>
                )}
              </Link>

              {/* Sign In Button */}
              <Link
                to="/account?tab=profile"
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold rounded-xl transition-colors shadow-sm"
              >
                <LogIn size={14} />
                Sign In
              </Link>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-surface-50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                    </span>
                  </div>
                  <ChevronDown size={14} className="hidden sm:block text-surface-400" />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-modal border border-surface-200 overflow-hidden z-50"
                      >
                        <div className="px-4 py-3 border-b border-surface-100 bg-surface-50/50">
                          <p className="text-sm font-semibold text-surface-900">{user?.name}</p>
                          <p className="text-xs text-surface-400">{user?.email}</p>
                        </div>
                        <div className="py-1">
                          {[
                            { icon: LayoutDashboard, label: 'Dashboard', href: '/account' },
                            { icon: Package, label: 'My Orders', href: '/account?tab=orders' },
                            { icon: Heart, label: 'Saved Designs', href: '/account?tab=designs' },
                            { icon: Settings, label: 'Settings', href: '/account?tab=profile' },
                          ].map(item => (
                            <Link
                              key={item.label}
                              to={item.href}
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-600 hover:bg-surface-50 hover:text-surface-900 transition-colors"
                            >
                              <item.icon size={16} />
                              {item.label}
                            </Link>
                          ))}
                          <div className="border-t border-surface-100 mt-1 pt-1">
                            <Link
                              to="/admin"
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-600 hover:bg-surface-50 hover:text-surface-900 transition-colors"
                            >
                              <Settings size={16} />
                              Admin Panel
                            </Link>
                            <button
                              onClick={() => { setUserMenuOpen(false); }}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 w-full transition-colors"
                            >
                              <LogOut size={16} />
                              Sign Out
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg text-surface-500 hover:text-surface-900 hover:bg-surface-50 transition-colors"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-surface-100"
            >
              <form onSubmit={handleSearch} className="max-w-2xl mx-auto px-4 py-3">
                <div className="relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search products, templates, designs..."
                    autoFocus
                    className="w-full pl-11 pr-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
                  />
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-surface-100"
            >
              <div className="px-4 py-3 space-y-1">
                {NAV_LINKS.map(link => (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 text-sm font-medium text-surface-600 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/account"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-surface-600 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                >
                  My Account
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
