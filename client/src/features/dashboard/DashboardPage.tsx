// ============================================================
// PrintCraft Studio — Dashboard Page
// Project grid, product selector, create new design flow
// ============================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Search, MoreHorizontal, Clock, Star, Trash2,
  Copy, Folder, Grid3X3, List, CreditCard, FileText,
  Image, Newspaper, BookOpen, Mail, Award, Shirt,
  Coffee, Package, Sticker, Tag, Calendar, Maximize
} from 'lucide-react';
import { PRODUCT_CONFIGS, mmToPixels } from '../editor/utils/productConfigs';
import { useEditorStore } from '../editor/store/editorStore';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  business: CreditCard,
  marketing: Newspaper,
  events: Award,
  packaging: Package,
  apparel: Shirt,
  promotional: Coffee,
  stationery: Tag,
  photo: Image,
};

interface SavedProject {
  id: string;
  name: string;
  productType: string;
  thumbnail: string;
  updatedAt: string;
}

export function DashboardPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [showProductPicker, setShowProductPicker] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const editor = useEditorStore();

  // Load saved projects from localStorage
  const [projects] = useState<SavedProject[]>(() => {
    try {
      const saved = localStorage.getItem('printcraft-projects');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const createNewDesign = (productId: string, sizeId: string) => {
    const config = PRODUCT_CONFIGS.find(p => p.id === productId);
    const size = config?.sizes.find(s => s.id === sizeId);
    if (!config || !size) return;

    const width = mmToPixels(size.width, config.defaultDPI);
    const height = mmToPixels(size.height, config.defaultDPI);

    editor.resetEditor();
    editor.loadDesign(
      [
        { id: '1', name: config.supportsFrontBack ? 'Front' : 'Page 1', objects: [], background: { type: 'color' as const, color: '#FFFFFF' }, width, height },
        ...(config.supportsFrontBack ? [{ id: '2', name: 'Back', objects: [], background: { type: 'color' as const, color: '#FFFFFF' }, width, height }] : []),
      ],
      productId,
      sizeId
    );
    editor.setProjectName(`New ${config.name}`);
    navigate('/editor');
  };

  const categories = ['all', ...new Set(PRODUCT_CONFIGS.map(p => p.category))];

  const filteredProducts = PRODUCT_CONFIGS.filter(p => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="h-screen bg-surface-50 overflow-y-auto">
      {/* Header */}
      <header className="bg-white border-b border-surface-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-sm">
              <span className="text-white text-sm font-bold">P</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-surface-900">PrintCraft Studio</h1>
              <p className="text-[11px] text-surface-400">Web-to-Print Designer</p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowProductPicker(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white
              text-sm font-semibold rounded-xl shadow-sm hover:shadow transition-all"
          >
            <Plus size={18} />
            New Design
          </motion.button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Start */}
        <section className="mb-10">
          <h2 className="text-sm font-semibold text-surface-700 mb-4">Quick Start</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {PRODUCT_CONFIGS.slice(0, 6).map((product, idx) => {
              const Icon = CATEGORY_ICONS[product.category] || FileText;
              return (
                <motion.button
                  key={product.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => createNewDesign(product.id, product.defaultSizeId)}
                  className="group flex flex-col items-center gap-2.5 p-5 rounded-2xl
                    bg-white border border-surface-200 hover:border-brand-300
                    hover:shadow-lg transition-all duration-200"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-surface-100 to-surface-50
                    group-hover:from-brand-50 group-hover:to-brand-100
                    flex items-center justify-center transition-colors">
                    <Icon size={22} className="text-surface-400 group-hover:text-brand-600 transition-colors" />
                  </div>
                  <span className="text-xs font-medium text-surface-600 group-hover:text-brand-700 transition-colors">
                    {product.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Recent Designs */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-surface-700">Your Designs</h2>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-surface-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search designs..."
                  className="pl-8 pr-3 py-1.5 text-xs bg-surface-100 border border-surface-200
                    rounded-lg outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400
                    w-48 transition-all"
                />
              </div>
              <div className="flex border border-surface-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 ${viewMode === 'grid' ? 'bg-brand-50 text-brand-600' : 'text-surface-400 hover:bg-surface-50'}`}
                >
                  <Grid3X3 size={14} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 ${viewMode === 'list' ? 'bg-brand-50 text-brand-600' : 'text-surface-400 hover:bg-surface-50'}`}
                >
                  <List size={14} />
                </button>
              </div>
            </div>
          </div>

          {projects.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-surface-100 flex items-center justify-center mb-4">
                <Image size={32} className="text-surface-300" />
              </div>
              <p className="text-sm font-medium text-surface-500 mb-2">No designs yet</p>
              <p className="text-xs text-surface-400 mb-6">Create your first design to get started</p>
              <button
                onClick={() => setShowProductPicker(true)}
                className="px-6 py-2.5 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700
                  rounded-xl shadow-sm transition-colors"
              >
                Create Design
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {projects.map(project => (
                <motion.div
                  key={project.id}
                  whileHover={{ y: -2 }}
                  className="group bg-white rounded-2xl border border-surface-200 overflow-hidden
                    hover:shadow-lg hover:border-brand-200 transition-all cursor-pointer"
                  onClick={() => navigate(`/editor/${project.id}`)}
                >
                  <div className="aspect-[4/3] bg-surface-100" />
                  <div className="p-3">
                    <h3 className="text-sm font-medium text-surface-800 truncate">{project.name}</h3>
                    <p className="text-[10px] text-surface-400 mt-0.5 flex items-center gap-1">
                      <Clock size={10} />
                      {project.updatedAt}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Product Picker Modal */}
      <AnimatePresence>
        {showProductPicker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
            onClick={() => setShowProductPicker(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-modal w-full max-w-3xl max-h-[80vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-surface-100">
                <h2 className="text-lg font-bold text-surface-900 mb-1">Choose a Product</h2>
                <p className="text-xs text-surface-400">Select a product type to start designing</p>
              </div>

              <div className="flex">
                {/* Category Sidebar */}
                <div className="w-48 border-r border-surface-100 p-3 bg-surface-50/50">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg mb-0.5 capitalize
                        transition-all ${
                        selectedCategory === cat
                          ? 'bg-brand-50 text-brand-700'
                          : 'text-surface-500 hover:bg-surface-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Product Grid */}
                <div className="flex-1 p-4 overflow-y-auto max-h-[60vh]">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filteredProducts.map(product => {
                      const Icon = CATEGORY_ICONS[product.category] || FileText;
                      return (
                        <button
                          key={product.id}
                          onClick={() => {
                            createNewDesign(product.id, product.defaultSizeId);
                            setShowProductPicker(false);
                          }}
                          className="group text-left p-4 rounded-xl border border-surface-200
                            hover:border-brand-300 hover:bg-brand-50/30 transition-all"
                        >
                          <Icon size={20} className="text-surface-400 group-hover:text-brand-600 mb-2 transition-colors" />
                          <h3 className="text-xs font-semibold text-surface-800 group-hover:text-brand-700">{product.name}</h3>
                          <p className="text-[10px] text-surface-400 mt-0.5">{product.sizes.length} sizes</p>
                          <p className="text-[10px] text-surface-300 mt-0.5">{product.description}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
