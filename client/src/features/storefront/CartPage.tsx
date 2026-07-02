// ============================================================
// PrintCraft Platform — Cart Page
// ============================================================

import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Minus, Plus, Trash2, Tag, X, ArrowRight, ChevronRight, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';
import { useState } from 'react';

export function CartPage() {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, promoCode, applyPromoCode, removePromoCode,
    getSubtotal, getTax, getShipping, getDiscount, getTotal } = useCartStore();
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = () => {
    setPromoError('');
    if (!promoInput.trim()) return;
    const success = applyPromoCode(promoInput);
    if (!success) setPromoError('Invalid promo code');
    else setPromoInput('');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-surface-50 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="w-24 h-24 mx-auto rounded-3xl bg-surface-100 flex items-center justify-center mb-6">
            <ShoppingBag size={40} className="text-surface-300" />
          </div>
          <h2 className="text-2xl font-bold text-surface-900 mb-2">Your cart is empty</h2>
          <p className="text-sm text-surface-400 mb-8">Browse our products and add items to get started</p>
          <Link to="/catalog" className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl shadow-lg transition-all text-sm">
            Browse Products <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-50">
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-surface-400">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-surface-700 font-medium">Shopping Cart</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-surface-900 mb-2">Shopping Cart</h1>
        <p className="text-sm text-surface-400 mb-8">{items.length} item{items.length > 1 ? 's' : ''} in your cart</p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                  className="bg-white rounded-2xl border border-surface-200 p-5"
                >
                  <div className="flex gap-5">
                    <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-surface-100 to-surface-50 flex items-center justify-center flex-shrink-0">
                      <ShoppingCart size={24} className="text-surface-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-base font-bold text-surface-900">{item.productName}</h3>
                          <p className="text-xs text-surface-400 mt-0.5">{item.size} • {item.paper} • {item.finish}</p>
                          <p className="text-xs text-surface-400">{item.lamination} • {item.sides === 'double' ? 'Double' : 'Single'}-sided</p>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors group">
                          <Trash2 size={16} className="text-surface-400 group-hover:text-red-500 transition-colors" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - (item.quantity > 100 ? 50 : 10)))}
                            className="w-8 h-8 rounded-lg border border-surface-200 flex items-center justify-center hover:bg-surface-50 transition-colors">
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-bold text-surface-800 w-16 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + (item.quantity >= 100 ? 50 : 10))}
                            className="w-8 h-8 rounded-lg border border-surface-200 flex items-center justify-center hover:bg-surface-50 transition-colors">
                            <Plus size={14} />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-surface-900">{formatCurrency(item.unitPrice * item.quantity)}</p>
                          <p className="text-[10px] text-surface-400">{formatCurrency(item.unitPrice)} each</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link to="/catalog" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 mt-4 transition-colors">
              ← Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div>
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="sticky top-24 bg-white rounded-2xl border border-surface-200 p-6">
              <h3 className="text-lg font-bold text-surface-900 mb-5">Order Summary</h3>

              {/* Promo Code */}
              <div className="mb-6">
                {promoCode ? (
                  <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                    <div className="flex items-center gap-2">
                      <Tag size={14} className="text-emerald-600" />
                      <span className="text-sm font-semibold text-emerald-700">{promoCode.code}</span>
                      <span className="text-xs text-emerald-500">{promoCode.type === 'percentage' ? `${promoCode.discount}% off` : `$${promoCode.discount} off`}</span>
                    </div>
                    <button onClick={removePromoCode} className="p-1 hover:bg-emerald-100 rounded transition-colors"><X size={14} className="text-emerald-600" /></button>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-2">
                      <input type="text" value={promoInput} onChange={e => { setPromoInput(e.target.value); setPromoError(''); }}
                        placeholder="Promo code" className="flex-1 px-3 py-2.5 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
                      <button onClick={handleApplyPromo} className="px-4 py-2.5 bg-surface-900 text-white text-sm font-semibold rounded-xl hover:bg-surface-800 transition-colors">Apply</button>
                    </div>
                    {promoError && <p className="text-xs text-red-500 mt-1.5">{promoError}</p>}
                    <p className="text-[10px] text-surface-400 mt-1.5">Try: SAVE10, SAVE20, WELCOME</p>
                  </div>
                )}
              </div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between"><span className="text-surface-500">Subtotal</span><span className="font-medium text-surface-800">{formatCurrency(getSubtotal())}</span></div>
                <div className="flex justify-between"><span className="text-surface-500">Tax (8%)</span><span className="font-medium text-surface-800">{formatCurrency(getTax())}</span></div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Shipping</span>
                  <span className="font-medium text-surface-800">{getShipping() === 0 ? <span className="text-emerald-600">Free</span> : formatCurrency(getShipping())}</span>
                </div>
                {getDiscount() > 0 && (
                  <div className="flex justify-between"><span className="text-emerald-600">Discount</span><span className="font-medium text-emerald-600">-{formatCurrency(getDiscount())}</span></div>
                )}
              </div>

              <div className="border-t border-surface-100 pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold">
                  <span className="text-surface-900">Total</span>
                  <span className="text-brand-600">{formatCurrency(getTotal())}</span>
                </div>
              </div>

              <button onClick={() => navigate('/checkout')}
                className="w-full px-6 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/20 transition-all flex items-center justify-center gap-2 text-sm">
                Proceed to Checkout <ArrowRight size={16} />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
