// ============================================================
// PrintCraft Platform — Product Configuration Page
// ============================================================

import { useState, useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Minus, Plus, ShoppingCart, ArrowRight, Info } from 'lucide-react';
import { getStorefrontProduct, defaultLaminationOptions } from '@/data/mockProducts';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';

export function ProductConfigPage() {
  const [searchParams] = useSearchParams();
  const slug = searchParams.get('product') || 'business-cards';
  const navigate = useNavigate();
  const product = getStorefrontProduct(slug);
  const addItem = useCartStore(s => s.addItem);

  const [selectedSize, setSelectedSize] = useState(0);
  const [selectedPaper, setSelectedPaper] = useState(0);
  const [selectedGsm, setSelectedGsm] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(0);
  const [selectedLamination, setSelectedLamination] = useState(0);
  const [sides, setSides] = useState<'single' | 'double'>('double');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [quantity, setQuantity] = useState(product?.minQuantity || 100);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-surface-900 mb-2">Product not found</h2>
          <Link to="/catalog" className="text-brand-600 text-sm font-semibold">Back to Catalog</Link>
        </div>
      </div>
    );
  }

  const size = product.sizeOptions[selectedSize];
  const paper = product.paperOptions[selectedPaper];
  const gsm = paper.gsmOptions[selectedGsm] || paper.gsmOptions[0];
  const finish = product.finishOptions[selectedFinish];
  const lamination = defaultLaminationOptions[selectedLamination];

  const pricing = useMemo(() => {
    const tier = product.pricingTiers.find(t => quantity >= t.minQty && quantity <= t.maxQty) || product.pricingTiers[product.pricingTiers.length - 1];
    let unitPrice = tier.pricePerUnit;
    unitPrice += unitPrice * (size?.priceModifier || 0);
    unitPrice += unitPrice * (paper?.priceModifier || 0);
    unitPrice += unitPrice * (finish?.priceModifier || 0);
    unitPrice += unitPrice * (lamination?.priceModifier || 0);
    if (sides === 'double') unitPrice *= 1.3;
    const subtotal = unitPrice * quantity;
    return { unitPrice, subtotal, tier };
  }, [quantity, selectedSize, selectedPaper, selectedFinish, selectedLamination, sides, product, size, paper, finish, lamination]);

  const handleAddToCart = () => {
    addItem({
      id: `cart-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      size: size.name,
      paper: `${paper.name} ${gsm}gsm`,
      paperGsm: gsm,
      finish: finish.name,
      lamination: lamination.name,
      sides,
      quantity,
      unitPrice: pricing.unitPrice,
      thumbnail: '',
    });
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-surface-50">
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-surface-400">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to={`/product/${slug}`} className="hover:text-brand-600 transition-colors">{product.name}</Link>
            <ChevronRight size={12} />
            <span className="text-surface-700 font-medium">Configure</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-surface-900 mb-2">Configure Your {product.name}</h1>
        <p className="text-sm text-surface-400 mb-8">Customize print options and add to cart</p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Config Options */}
          <div className="lg:col-span-2 space-y-6">
            {/* Size */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-surface-200 p-6">
              <h3 className="text-sm font-bold text-surface-800 mb-4">Size</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {product.sizeOptions.map((s, i) => (
                  <button key={s.id} onClick={() => setSelectedSize(i)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${selectedSize === i ? 'border-brand-500 bg-brand-50' : 'border-surface-200 hover:border-surface-300'}`}>
                    <span className="text-sm font-semibold text-surface-800 block">{s.name}</span>
                    <span className="text-[10px] text-surface-400">{s.dimensions}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Orientation */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-2xl border border-surface-200 p-6">
              <h3 className="text-sm font-bold text-surface-800 mb-4">Orientation</h3>
              <div className="flex gap-3">
                {(['portrait', 'landscape'] as const).map(o => (
                  <button key={o} onClick={() => setOrientation(o)}
                    className={`flex items-center gap-3 px-5 py-3 rounded-xl border-2 transition-all ${orientation === o ? 'border-brand-500 bg-brand-50' : 'border-surface-200 hover:border-surface-300'}`}>
                    <div className={`rounded border-2 ${orientation === o ? 'border-brand-500' : 'border-surface-300'} ${o === 'portrait' ? 'w-5 h-7' : 'w-7 h-5'}`} />
                    <span className="text-sm font-medium text-surface-700 capitalize">{o}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Paper Type & GSM */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl border border-surface-200 p-6">
              <h3 className="text-sm font-bold text-surface-800 mb-4">Paper Type</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                {product.paperOptions.map((p, i) => (
                  <button key={p.id} onClick={() => { setSelectedPaper(i); setSelectedGsm(0); }}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${selectedPaper === i ? 'border-brand-500 bg-brand-50' : 'border-surface-200 hover:border-surface-300'}`}>
                    <span className="text-sm font-semibold text-surface-800">{p.name}</span>
                    {p.priceModifier !== 0 && <span className="text-[10px] text-surface-400 block mt-0.5">{p.priceModifier > 0 ? '+' : ''}{(p.priceModifier * 100).toFixed(0)}%</span>}
                  </button>
                ))}
              </div>
              <h4 className="text-xs font-semibold text-surface-500 mb-2">Weight (GSM)</h4>
              <div className="flex gap-2">
                {paper.gsmOptions.map((g, i) => (
                  <button key={g} onClick={() => setSelectedGsm(i)}
                    className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all ${selectedGsm === i ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-surface-200 text-surface-600 hover:border-surface-300'}`}>
                    {g}gsm
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Finish & Lamination */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-2xl border border-surface-200 p-6">
              <h3 className="text-sm font-bold text-surface-800 mb-4">Finish</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
                {product.finishOptions.map((f, i) => (
                  <button key={f.id} onClick={() => setSelectedFinish(i)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${selectedFinish === i ? 'border-brand-500 bg-brand-50' : 'border-surface-200 hover:border-surface-300'}`}>
                    <span className="text-sm font-semibold text-surface-800">{f.name}</span>
                    <span className="text-[10px] text-surface-400 block">{f.description}</span>
                  </button>
                ))}
              </div>
              <h3 className="text-sm font-bold text-surface-800 mb-4">Lamination</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {defaultLaminationOptions.map((l, i) => (
                  <button key={l.id} onClick={() => setSelectedLamination(i)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${selectedLamination === i ? 'border-brand-500 bg-brand-50' : 'border-surface-200 hover:border-surface-300'}`}>
                    <span className="text-xs font-semibold text-surface-800">{l.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Sides & Quantity */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl border border-surface-200 p-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-bold text-surface-800 mb-4">Printing Sides</h3>
                  <div className="flex gap-3">
                    {(['single', 'double'] as const).map(s => (
                      <button key={s} onClick={() => setSides(s)}
                        className={`flex-1 px-4 py-3 rounded-xl border-2 text-sm font-medium capitalize transition-all ${sides === s ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-surface-200 text-surface-600 hover:border-surface-300'}`}>
                        {s}-sided
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-surface-800 mb-4">Quantity</h3>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setQuantity(Math.max(product.minQuantity, quantity - (quantity >= 100 ? 50 : 10)))}
                      className="w-10 h-10 rounded-xl border border-surface-200 flex items-center justify-center hover:bg-surface-50 transition-colors">
                      <Minus size={16} className="text-surface-600" />
                    </button>
                    <input type="number" value={quantity} min={product.minQuantity}
                      onChange={e => setQuantity(Math.max(product.minQuantity, parseInt(e.target.value) || product.minQuantity))}
                      className="w-24 text-center py-2.5 text-sm font-bold border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                    <button onClick={() => setQuantity(quantity + (quantity >= 100 ? 50 : 10))}
                      className="w-10 h-10 rounded-xl border border-surface-200 flex items-center justify-center hover:bg-surface-50 transition-colors">
                      <Plus size={16} className="text-surface-600" />
                    </button>
                  </div>
                  <p className="text-[10px] text-surface-400 mt-2">Min. {product.minQuantity} units</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="sticky top-24 bg-white rounded-2xl border border-surface-200 p-6">
              <h3 className="text-lg font-bold text-surface-900 mb-5">Order Summary</h3>
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between"><span className="text-surface-500">Product</span><span className="font-medium text-surface-800">{product.name}</span></div>
                <div className="flex justify-between"><span className="text-surface-500">Size</span><span className="font-medium text-surface-800">{size.name}</span></div>
                <div className="flex justify-between"><span className="text-surface-500">Paper</span><span className="font-medium text-surface-800">{paper.name} {gsm}gsm</span></div>
                <div className="flex justify-between"><span className="text-surface-500">Finish</span><span className="font-medium text-surface-800">{finish.name}</span></div>
                <div className="flex justify-between"><span className="text-surface-500">Lamination</span><span className="font-medium text-surface-800">{lamination.name}</span></div>
                <div className="flex justify-between"><span className="text-surface-500">Sides</span><span className="font-medium text-surface-800 capitalize">{sides}-sided</span></div>
                <div className="flex justify-between"><span className="text-surface-500">Orientation</span><span className="font-medium text-surface-800 capitalize">{orientation}</span></div>
                <div className="flex justify-between"><span className="text-surface-500">Quantity</span><span className="font-medium text-surface-800">{quantity.toLocaleString()}</span></div>
              </div>

              <div className="border-t border-surface-100 pt-4 mb-6">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-surface-500">Unit Price</span>
                  <span className="font-medium text-surface-700">{formatCurrency(pricing.unitPrice)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-surface-900">Total</span>
                  <span className="text-brand-600">{formatCurrency(pricing.subtotal)}</span>
                </div>
              </div>

              <button onClick={handleAddToCart}
                className="w-full px-6 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/20 transition-all flex items-center justify-center gap-2 text-sm mb-3">
                <ShoppingCart size={16} /> Add to Cart
              </button>

              <div className="flex items-start gap-2 p-3 bg-blue-50/50 rounded-xl">
                <Info size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                <p className="text-[10px] text-blue-600">Estimated turnaround: {product.turnaround}. Free shipping on orders over $100.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
