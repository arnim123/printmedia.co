// ============================================================
// PrintCraft Platform — Template Browser Page
// ============================================================

import { useState, useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ChevronRight, Eye, Palette, Crown, SlidersHorizontal } from 'lucide-react';
import { TEMPLATES, TEMPLATE_STYLES, TEMPLATE_INDUSTRIES, searchTemplates } from '@/data/mockTemplates';

export function TemplateBrowserPage() {
  const [searchParams] = useSearchParams();
  const productFilter = searchParams.get('product') || '';
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [styleFilter, setStyleFilter] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [categoryTab, setCategoryTab] = useState(productFilter || 'all');
  const [previewTemplate, setPreviewTemplate] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const productTypes = useMemo(() => {
    const types = [...new Set(TEMPLATES.map(t => t.productType))];
    return types;
  }, []);

  const filtered = useMemo(() => {
    return searchTemplates(search, {
      style: styleFilter || undefined,
      industry: industryFilter || undefined,
      productType: categoryTab !== 'all' ? categoryTab : undefined,
    });
  }, [search, styleFilter, industryFilter, categoryTab]);

  const previewData = previewTemplate ? TEMPLATES.find(t => t.id === previewTemplate) : null;

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Header */}
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-surface-400">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-surface-700 font-medium">Templates</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Title and Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-surface-900">Design Templates</h1>
            <p className="text-sm text-surface-400 mt-1">{filtered.length} templates available</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search templates..."
                className="w-full sm:w-64 pl-9 pr-3 py-2.5 text-sm bg-white border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl border transition-colors ${
                showFilters ? 'bg-brand-50 border-brand-200 text-brand-700' : 'bg-white border-surface-200 text-surface-600 hover:border-surface-300'
              }`}
            >
              <SlidersHorizontal size={16} />
              Filters
              {(styleFilter || industryFilter) && (
                <span className="w-5 h-5 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {[styleFilter, industryFilter].filter(Boolean).length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="p-5 bg-white rounded-2xl border border-surface-200 flex flex-wrap gap-6">
                <div>
                  <label className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2 block">Style</label>
                  <select
                    value={styleFilter}
                    onChange={e => setStyleFilter(e.target.value)}
                    className="px-3 py-2 text-sm bg-surface-50 border border-surface-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 capitalize"
                  >
                    <option value="">All Styles</option>
                    {TEMPLATE_STYLES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2 block">Industry</label>
                  <select
                    value={industryFilter}
                    onChange={e => setIndustryFilter(e.target.value)}
                    className="px-3 py-2 text-sm bg-surface-50 border border-surface-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 capitalize"
                  >
                    <option value="">All Industries</option>
                    {TEMPLATE_INDUSTRIES.map(i => <option key={i} value={i} className="capitalize">{i}</option>)}
                  </select>
                </div>
                {(styleFilter || industryFilter) && (
                  <button
                    onClick={() => { setStyleFilter(''); setIndustryFilter(''); }}
                    className="self-end text-xs text-brand-600 font-semibold hover:underline pb-2"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          <button
            onClick={() => setCategoryTab('all')}
            className={`flex-shrink-0 px-4 py-2 text-xs font-semibold rounded-full border transition-colors ${
              categoryTab === 'all' ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-surface-600 border-surface-200 hover:border-brand-300'
            }`}
          >
            All Templates
          </button>
          {productTypes.map(type => (
            <button
              key={type}
              onClick={() => setCategoryTab(type)}
              className={`flex-shrink-0 px-4 py-2 text-xs font-semibold rounded-full border capitalize transition-colors ${
                categoryTab === type ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-surface-600 border-surface-200 hover:border-brand-300'
              }`}
            >
              {type.replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((tmpl, idx) => (
            <motion.div
              key={tmpl.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(idx * 0.02, 0.3) }}
              className="group relative bg-white rounded-2xl border border-surface-200 overflow-hidden hover:shadow-xl hover:border-brand-200 transition-all duration-300"
            >
              {/* Template Preview */}
              <div className="aspect-[3/4] relative overflow-hidden cursor-pointer" onClick={() => setPreviewTemplate(tmpl.id)}>
                <div
                  className="absolute inset-0 transition-transform duration-300 group-hover:scale-105"
                  style={{ background: `linear-gradient(135deg, ${tmpl.colors[0]}15, ${tmpl.colors[1]}25, ${tmpl.colors[2]}15)` }}
                >
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <div className="w-full space-y-2.5">
                      <div className="h-3 rounded-full" style={{ background: tmpl.colors[0], width: '75%' }} />
                      <div className="h-2 rounded-full bg-surface-200" style={{ width: '100%' }} />
                      <div className="h-2 rounded-full bg-surface-200" style={{ width: '85%' }} />
                      <div className="h-2 rounded-full bg-surface-200" style={{ width: '55%' }} />
                      <div className="mt-4 h-10 rounded-lg" style={{ background: `${tmpl.colors[0]}20`, width: '60%' }} />
                      <div className="flex gap-1.5 mt-3">
                        {tmpl.colors.map((c, i) => (
                          <div key={i} className="w-4 h-4 rounded-full border-2 border-white shadow-sm" style={{ background: c }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100">
                  <div className="flex gap-2">
                    <button className="p-2.5 bg-white rounded-xl shadow-lg hover:bg-surface-50 transition-colors" onClick={e => { e.stopPropagation(); setPreviewTemplate(tmpl.id); }}>
                      <Eye size={16} className="text-surface-700" />
                    </button>
                    <button
                      className="p-2.5 bg-brand-600 rounded-xl shadow-lg hover:bg-brand-700 transition-colors"
                      onClick={e => { e.stopPropagation(); navigate('/editor'); }}
                    >
                      <Palette size={16} className="text-white" />
                    </button>
                  </div>
                </div>

                {/* Badges */}
                {tmpl.premium && (
                  <span className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 bg-amber-400 text-amber-900 text-[9px] font-bold rounded-full">
                    <Crown size={10} /> PRO
                  </span>
                )}
              </div>

              <div className="p-3">
                <h4 className="text-xs font-semibold text-surface-800 truncate">{tmpl.name}</h4>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[10px] text-surface-400 capitalize">{tmpl.category}</p>
                  <p className="text-[10px] text-surface-400">{tmpl.uses.toLocaleString()} uses</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <Filter size={40} className="mx-auto text-surface-300 mb-4" />
            <h3 className="text-lg font-semibold text-surface-700 mb-2">No templates found</h3>
            <p className="text-sm text-surface-400">Try different search terms or filters</p>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setPreviewTemplate(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-modal w-full max-w-2xl overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-5 border-b border-surface-100">
                <div>
                  <h3 className="text-lg font-bold text-surface-900">{previewData.name}</h3>
                  <p className="text-xs text-surface-400 capitalize">{previewData.category} • {previewData.style} • {previewData.industry}</p>
                </div>
                <button onClick={() => setPreviewTemplate(null)} className="p-2 hover:bg-surface-100 rounded-lg transition-colors">
                  <X size={18} className="text-surface-400" />
                </button>
              </div>

              <div className="aspect-[16/10] relative" style={{ background: `linear-gradient(135deg, ${previewData.colors[0]}15, ${previewData.colors[1]}25, ${previewData.colors[2]}15)` }}>
                <div className="absolute inset-0 flex items-center justify-center p-12">
                  <div className="w-full max-w-sm space-y-3">
                    <div className="h-5 rounded-full" style={{ background: previewData.colors[0], width: '75%' }} />
                    <div className="h-3 rounded-full bg-surface-200" style={{ width: '100%' }} />
                    <div className="h-3 rounded-full bg-surface-200" style={{ width: '85%' }} />
                    <div className="h-3 rounded-full bg-surface-200" style={{ width: '55%' }} />
                    <div className="mt-6 h-14 rounded-xl" style={{ background: `${previewData.colors[0]}20` }} />
                    <div className="flex gap-2 mt-4">
                      {previewData.colors.map((c, i) => (
                        <div key={i} className="w-6 h-6 rounded-full border-2 border-white shadow-sm" style={{ background: c }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-surface-400">
                  <span>{previewData.uses.toLocaleString()} uses</span>
                  <span className="capitalize">{previewData.style}</span>
                  {previewData.premium && (
                    <span className="flex items-center gap-1 text-amber-600 font-semibold"><Crown size={12} /> Premium</span>
                  )}
                </div>
                <button
                  onClick={() => { setPreviewTemplate(null); navigate('/editor'); }}
                  className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  Customize Template
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
