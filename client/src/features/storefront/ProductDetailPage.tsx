// ============================================================
// PrintCraft Platform — Product Detail Page
// ============================================================

import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ChevronRight, Check, Truck, Shield, Zap, ArrowRight } from 'lucide-react';
import { getStorefrontProduct, STOREFRONT_PRODUCTS } from '@/data/mockProducts';
import { formatCurrency } from '@/lib/utils';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = getStorefrontProduct(slug || '');
  const [selectedSize, setSelectedSize] = useState(0);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-surface-900 mb-2">Product Not Found</h2>
          <Link to="/catalog" className="text-brand-600 text-sm font-semibold">Back to Catalog</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = STOREFRONT_PRODUCTS.filter(p => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-surface-50 border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-surface-400">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/catalog" className="hover:text-brand-600 transition-colors">Products</Link>
            <ChevronRight size={12} />
            <span className="text-surface-700 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="aspect-square bg-gradient-to-br from-surface-100 to-surface-50 rounded-3xl flex items-center justify-center relative overflow-hidden border border-surface-200">
              <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center shadow-xl">
                <span className="text-7xl">📄</span>
              </div>
              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1.5 bg-brand-600 text-white text-xs font-bold rounded-full shadow-sm">
                  {product.badge}
                </span>
              )}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">{product.category}</span>
            </div>

            <h1 className="text-3xl font-bold text-surface-900 mb-3">{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-surface-200'} />
                ))}
              </div>
              <span className="text-sm font-semibold text-surface-700">{product.rating}</span>
              <span className="text-sm text-surface-400">({product.reviewCount.toLocaleString()} reviews)</span>
            </div>

            <p className="text-surface-600 mb-6 leading-relaxed">{product.longDescription}</p>

            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-3xl font-bold text-surface-900">From {formatCurrency(product.basePrice)}</span>
              <span className="text-sm text-surface-400">starting price</span>
            </div>

            {/* Size Selector */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-surface-700 mb-3">Available Sizes</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizeOptions.map((size, idx) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(idx)}
                    className={`px-4 py-2.5 text-sm rounded-xl border-2 transition-all ${
                      selectedSize === idx
                        ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold'
                        : 'border-surface-200 text-surface-600 hover:border-surface-300'
                    }`}
                  >
                    {size.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-surface-700 mb-3">Key Features</h3>
              <div className="grid grid-cols-2 gap-2">
                {product.features.map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm text-surface-600">
                    <Check size={14} className="text-emerald-500 flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => navigate(`/design-method/${product.slug}`)}
              className="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/20 hover:shadow-brand-700/25 transition-all text-sm flex items-center justify-center gap-2"
            >
              Start Designing <ArrowRight size={16} />
            </button>

            {/* Trust */}
            <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-surface-100">
              {[
                { icon: Truck, text: product.turnaround },
                { icon: Shield, text: 'Quality Guarantee' },
                { icon: Zap, text: 'Free Shipping 100+' },
              ].map(t => (
                <div key={t.text} className="flex items-center gap-2 text-xs text-surface-500">
                  <t.icon size={14} className="text-surface-400" />
                  {t.text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Pricing Table */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h2 className="text-xl font-bold text-surface-900 mb-6">Volume Pricing</h2>
          <div className="bg-surface-50 rounded-2xl border border-surface-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-200 bg-surface-100/50">
                  <th className="text-left px-6 py-3 font-semibold text-surface-600">Quantity</th>
                  <th className="text-right px-6 py-3 font-semibold text-surface-600">Price Per Unit</th>
                  <th className="text-right px-6 py-3 font-semibold text-surface-600">Total Price</th>
                  <th className="text-right px-6 py-3 font-semibold text-surface-600">You Save</th>
                </tr>
              </thead>
              <tbody>
                {product.pricingTiers.map((tier, idx) => {
                  const savings = idx > 0 ? ((product.pricingTiers[0].pricePerUnit - tier.pricePerUnit) / product.pricingTiers[0].pricePerUnit * 100) : 0;
                  return (
                    <tr key={tier.minQty} className="border-b border-surface-100 last:border-0 hover:bg-white transition-colors">
                      <td className="px-6 py-3 text-surface-700">{tier.minQty} - {tier.maxQty.toLocaleString()}</td>
                      <td className="px-6 py-3 text-right font-semibold text-surface-900">{formatCurrency(tier.pricePerUnit)}</td>
                      <td className="px-6 py-3 text-right text-surface-600">{formatCurrency(tier.pricePerUnit * tier.minQty)}</td>
                      <td className="px-6 py-3 text-right">
                        {savings > 0 ? (
                          <span className="text-emerald-600 font-semibold">{savings.toFixed(0)}% off</span>
                        ) : (
                          <span className="text-surface-400">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.section>

        {/* Tabs */}
        <section className="mt-16">
          <div className="flex gap-6 border-b border-surface-200 mb-8">
            {(['description', 'specs', 'reviews'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-semibold capitalize border-b-2 transition-colors ${
                  activeTab === tab ? 'border-brand-600 text-brand-600' : 'border-transparent text-surface-400 hover:text-surface-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="prose prose-sm max-w-none text-surface-600">
              <p>{product.longDescription}</p>
              <h3 className="text-surface-900 font-bold mt-6">What's Included</h3>
              <ul>
                {product.features.map(f => <li key={f}>{f}</li>)}
              </ul>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
              <div className="p-4 bg-surface-50 rounded-xl">
                <span className="text-xs text-surface-400">Available Sizes</span>
                <p className="text-sm font-semibold text-surface-800 mt-1">{product.sizeOptions.map(s => s.name).join(', ')}</p>
              </div>
              <div className="p-4 bg-surface-50 rounded-xl">
                <span className="text-xs text-surface-400">Paper Options</span>
                <p className="text-sm font-semibold text-surface-800 mt-1">{product.paperOptions.map(p => p.name).join(', ')}</p>
              </div>
              <div className="p-4 bg-surface-50 rounded-xl">
                <span className="text-xs text-surface-400">Min. Quantity</span>
                <p className="text-sm font-semibold text-surface-800 mt-1">{product.minQuantity} units</p>
              </div>
              <div className="p-4 bg-surface-50 rounded-xl">
                <span className="text-xs text-surface-400">Turnaround</span>
                <p className="text-sm font-semibold text-surface-800 mt-1">{product.turnaround}</p>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4 max-w-2xl">
              {[
                { name: 'Sarah C.', rating: 5, date: '2 weeks ago', text: 'Absolutely love the quality! The colors are vibrant and the paper stock is premium. Will order again.' },
                { name: 'Mike T.', rating: 5, date: '1 month ago', text: 'Fast delivery and excellent print quality. The design studio made customization super easy.' },
                { name: 'Jessica L.', rating: 4, date: '1 month ago', text: 'Great product overall. Took a bit longer than expected to ship, but the quality made up for it.' },
              ].map((review, idx) => (
                <div key={idx} className="p-5 bg-surface-50 rounded-2xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-purple-500 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{review.name[0]}</span>
                      </div>
                      <span className="text-sm font-semibold text-surface-800">{review.name}</span>
                    </div>
                    <span className="text-xs text-surface-400">{review.date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={12} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-surface-600">{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-bold text-surface-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map(p => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  className="group block bg-white rounded-2xl border border-surface-200 overflow-hidden hover:shadow-lg hover:border-brand-200 transition-all"
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-surface-100 to-surface-50 flex items-center justify-center">
                    <span className="text-4xl">📄</span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-surface-800 group-hover:text-brand-700 transition-colors">{p.name}</h3>
                    <p className="text-sm font-semibold text-brand-600 mt-1">From {formatCurrency(p.basePrice)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
