// ============================================================
// PrintCraft Platform — Product Catalog Page
// ============================================================

import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Star, ArrowUpDown, Grid3X3, List, ChevronRight } from 'lucide-react';
import { STOREFRONT_PRODUCTS, PRODUCT_CATEGORIES } from '@/data/mockProducts';
import { formatCurrency } from '@/lib/utils';

type SortOption = 'popular' | 'price-low' | 'price-high' | 'name' | 'rating';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('search') || '';
  const [search, setSearch] = useState(searchQuery);
  const [sort, setSort] = useState<SortOption>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    let products = [...STOREFRONT_PRODUCTS];
    if (categoryFilter !== 'all') {
      products = products.filter(p => p.categorySlug === categoryFilter);
    }
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    switch (sort) {
      case 'price-low': products.sort((a, b) => a.basePrice - b.basePrice); break;
      case 'price-high': products.sort((a, b) => b.basePrice - a.basePrice); break;
      case 'name': products.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'rating': products.sort((a, b) => b.rating - a.rating); break;
      default: products.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
    }
    return products;
  }, [categoryFilter, search, sort]);

  const setCategory = (slug: string) => {
    const params = new URLSearchParams(searchParams);
    if (slug === 'all') params.delete('category');
    else params.set('category', slug);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-surface-400">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-surface-700 font-medium">Products</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="sticky top-24">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-surface-400 mb-3">Categories</h3>
              <nav className="space-y-0.5">
                <button
                  onClick={() => setCategory('all')}
                  className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${categoryFilter === 'all' ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-surface-600 hover:bg-surface-100'}`}
                >
                  All Products
                </button>
                {PRODUCT_CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.slug)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors flex items-center justify-between ${categoryFilter === cat.slug ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-surface-600 hover:bg-surface-100'}`}
                  >
                    {cat.name}
                    <span className="text-[10px] text-surface-400">{cat.productCount}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-surface-900">
                  {categoryFilter === 'all' ? 'All Products' : PRODUCT_CATEGORIES.find(c => c.slug === categoryFilter)?.name || 'Products'}
                </h1>
                <p className="text-sm text-surface-400 mt-1">{filtered.length} products found</p>
              </div>

              <div className="flex items-center gap-3">
                {/* Search */}
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search products..."
                    className="pl-9 pr-3 py-2 text-sm bg-white border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 w-52 transition-all"
                  />
                </div>

                {/* Sort */}
                <div className="relative">
                  <select
                    value={sort}
                    onChange={e => setSort(e.target.value as SortOption)}
                    className="appearance-none pl-3 pr-8 py-2 text-sm bg-white border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 cursor-pointer"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="name">Name A-Z</option>
                  </select>
                  <ArrowUpDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
                </div>

                {/* View Toggle */}
                <div className="hidden sm:flex border border-surface-200 rounded-xl overflow-hidden">
                  <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-brand-50 text-brand-600' : 'text-surface-400 hover:bg-surface-50'}`}>
                    <Grid3X3 size={16} />
                  </button>
                  <button onClick={() => setViewMode('list')} className={`p-2 ${viewMode === 'list' ? 'bg-brand-50 text-brand-600' : 'text-surface-400 hover:bg-surface-50'}`}>
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Category Pills */}
            <div className="flex gap-2 overflow-x-auto pb-4 lg:hidden scrollbar-hide mb-4">
              <button
                onClick={() => setCategory('all')}
                className={`flex-shrink-0 px-4 py-1.5 text-xs font-medium rounded-full border transition-colors ${categoryFilter === 'all' ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-surface-600 border-surface-200 hover:border-brand-300'}`}
              >
                All
              </button>
              {PRODUCT_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.slug)}
                  className={`flex-shrink-0 px-4 py-1.5 text-xs font-medium rounded-full border transition-colors ${categoryFilter === cat.slug ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-surface-600 border-surface-200 hover:border-brand-300'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03 }}
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="group block bg-white rounded-2xl border border-surface-200 overflow-hidden hover:shadow-xl hover:border-brand-200 transition-all duration-300"
                    >
                      <div className="relative aspect-[16/10] bg-gradient-to-br from-surface-100 to-surface-50 overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <span className="text-3xl">📄</span>
                          </div>
                        </div>
                        {product.badge && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 bg-brand-600 text-white text-[10px] font-bold rounded-full shadow-sm">
                            {product.badge}
                          </span>
                        )}
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-base font-bold text-surface-900 group-hover:text-brand-700 transition-colors">{product.name}</h3>
                            <p className="text-xs text-surface-400 mt-0.5">{product.category}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-base font-bold text-brand-600">From {formatCurrency(product.basePrice)}</p>
                          </div>
                        </div>
                        <p className="text-xs text-surface-500 mb-3 leading-relaxed line-clamp-2">{product.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Star size={12} className="text-amber-400 fill-amber-400" />
                            <span className="text-xs font-semibold text-surface-700">{product.rating}</span>
                            <span className="text-xs text-surface-400">({product.reviewCount.toLocaleString()})</span>
                          </div>
                          <span className="text-xs text-surface-400">{product.turnaround}</span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="group flex items-center gap-5 bg-white rounded-2xl border border-surface-200 p-4 hover:shadow-lg hover:border-brand-200 transition-all"
                    >
                      <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-surface-100 to-surface-50 flex items-center justify-center flex-shrink-0">
                        <span className="text-3xl">📄</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-base font-bold text-surface-900 group-hover:text-brand-700 transition-colors">{product.name}</h3>
                          {product.badge && (
                            <span className="px-2 py-0.5 bg-brand-100 text-brand-700 text-[10px] font-bold rounded-full">{product.badge}</span>
                          )}
                        </div>
                        <p className="text-xs text-surface-500 mb-2">{product.description}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Star size={12} className="text-amber-400 fill-amber-400" />
                            <span className="text-xs font-semibold text-surface-700">{product.rating}</span>
                          </div>
                          <span className="text-xs text-surface-400">{product.turnaround}</span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-lg font-bold text-brand-600">{formatCurrency(product.basePrice)}</p>
                        <p className="text-[10px] text-surface-400">Starting from</p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <SlidersHorizontal size={40} className="mx-auto text-surface-300 mb-4" />
                <h3 className="text-lg font-semibold text-surface-700 mb-2">No products found</h3>
                <p className="text-sm text-surface-400">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
