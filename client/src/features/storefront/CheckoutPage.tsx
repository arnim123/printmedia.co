// ============================================================
// PrintCraft Platform — Multi-Step Checkout Page
// ============================================================

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Check, MapPin, CreditCard, Eye, Lock, ArrowRight, Truck } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { MOCK_ADDRESSES } from '@/data/mockOrders';
import { formatCurrency, generateOrderId } from '@/lib/utils';

type Step = 'shipping' | 'payment' | 'review';
const STEPS: { key: Step; label: string; icon: React.ElementType }[] = [
  { key: 'shipping', label: 'Shipping', icon: MapPin },
  { key: 'payment', label: 'Payment', icon: CreditCard },
  { key: 'review', label: 'Review', icon: Eye },
];

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, getSubtotal, getTax, getShipping, getDiscount, getTotal, clearCart, promoCode } = useCartStore();
  const [step, setStep] = useState<Step>('shipping');
  const [selectedAddress, setSelectedAddress] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const [processing, setProcessing] = useState(false);

  const stepIndex = STEPS.findIndex(s => s.key === step);

  const handlePlaceOrder = () => {
    setProcessing(true);
    setTimeout(() => {
      const orderId = generateOrderId();
      clearCart();
      navigate(`/order-confirmation?order=${orderId}`);
    }, 2000);
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-surface-50">
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-surface-400">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/cart" className="hover:text-brand-600 transition-colors">Cart</Link>
            <ChevronRight size={12} />
            <span className="text-surface-700 font-medium">Checkout</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Progress Stepper */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {STEPS.map((s, idx) => (
            <div key={s.key} className="flex items-center">
              <button
                onClick={() => idx < stepIndex && setStep(s.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  idx <= stepIndex ? 'text-brand-700' : 'text-surface-400'
                } ${idx < stepIndex ? 'cursor-pointer hover:bg-brand-50' : 'cursor-default'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  idx < stepIndex ? 'bg-brand-600 text-white' : idx === stepIndex ? 'bg-brand-100 text-brand-700 ring-2 ring-brand-500' : 'bg-surface-100 text-surface-400'
                }`}>
                  {idx < stepIndex ? <Check size={14} /> : idx + 1}
                </div>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {idx < STEPS.length - 1 && (
                <div className={`w-12 h-0.5 mx-1 rounded ${idx < stepIndex ? 'bg-brand-500' : 'bg-surface-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Step Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* SHIPPING */}
              {step === 'shipping' && (
                <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-xl font-bold text-surface-900 mb-6">Shipping Address</h2>
                  <div className="space-y-3 mb-6">
                    {MOCK_ADDRESSES.map((addr, idx) => (
                      <button key={addr.id} onClick={() => setSelectedAddress(idx)}
                        className={`w-full text-left p-5 rounded-2xl border-2 transition-all ${
                          selectedAddress === idx ? 'border-brand-500 bg-brand-50/50' : 'border-surface-200 hover:border-surface-300 bg-white'
                        }`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-surface-800">{addr.label}</span>
                            {addr.isDefault && <span className="text-[9px] font-bold bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded">DEFAULT</span>}
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedAddress === idx ? 'border-brand-500 bg-brand-500' : 'border-surface-300'
                          }`}>
                            {selectedAddress === idx && <Check size={12} className="text-white" />}
                          </div>
                        </div>
                        <p className="text-sm text-surface-600">{addr.firstName} {addr.lastName}</p>
                        {addr.company && <p className="text-xs text-surface-400">{addr.company}</p>}
                        <p className="text-xs text-surface-400">{addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}</p>
                        <p className="text-xs text-surface-400">{addr.city}, {addr.state} {addr.zip}</p>
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setStep('payment')}
                    className="px-8 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg transition-all text-sm flex items-center gap-2">
                    Continue to Payment <ArrowRight size={16} />
                  </button>
                </motion.div>
              )}

              {/* PAYMENT */}
              {step === 'payment' && (
                <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-xl font-bold text-surface-900 mb-6">Payment Method</h2>
                  <div className="space-y-3 mb-6">
                    <button onClick={() => setPaymentMethod('card')}
                      className={`w-full text-left p-5 rounded-2xl border-2 transition-all ${paymentMethod === 'card' ? 'border-brand-500 bg-brand-50/50' : 'border-surface-200 bg-white hover:border-surface-300'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CreditCard size={20} className="text-surface-500" />
                          <span className="text-sm font-bold text-surface-800">Credit / Debit Card</span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="px-1.5 py-0.5 bg-surface-100 rounded text-[9px] font-bold text-surface-500">VISA</span>
                          <span className="px-1.5 py-0.5 bg-surface-100 rounded text-[9px] font-bold text-surface-500">MC</span>
                          <span className="px-1.5 py-0.5 bg-surface-100 rounded text-[9px] font-bold text-surface-500">AMEX</span>
                        </div>
                      </div>
                    </button>

                    {paymentMethod === 'card' && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="overflow-hidden">
                        <div className="bg-white rounded-2xl border border-surface-200 p-6 space-y-4">
                          <div>
                            <label className="text-xs font-semibold text-surface-600 block mb-1.5">Card Number</label>
                            <input type="text" placeholder="4242 4242 4242 4242" className="w-full px-4 py-3 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-xs font-semibold text-surface-600 block mb-1.5">Expiry</label>
                              <input type="text" placeholder="MM / YY" className="w-full px-4 py-3 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
                            </div>
                            <div>
                              <label className="text-xs font-semibold text-surface-600 block mb-1.5">CVC</label>
                              <input type="text" placeholder="123" className="w-full px-4 py-3 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
                            </div>
                          </div>
                          <div>
                            <label className="text-xs font-semibold text-surface-600 block mb-1.5">Name on Card</label>
                            <input type="text" placeholder="Alex Johnson" className="w-full px-4 py-3 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    <button onClick={() => setPaymentMethod('paypal')}
                      className={`w-full text-left p-5 rounded-2xl border-2 transition-all ${paymentMethod === 'paypal' ? 'border-brand-500 bg-brand-50/50' : 'border-surface-200 bg-white hover:border-surface-300'}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                          <span className="text-blue-700 text-xs font-bold">PP</span>
                        </div>
                        <span className="text-sm font-bold text-surface-800">PayPal</span>
                      </div>
                    </button>
                  </div>

                  <div className="flex gap-3">
                    <button onClick={() => setStep('shipping')} className="px-6 py-3.5 border border-surface-200 text-surface-600 font-semibold rounded-xl hover:bg-surface-50 transition-all text-sm">Back</button>
                    <button onClick={() => setStep('review')}
                      className="px-8 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg transition-all text-sm flex items-center gap-2">
                      Review Order <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* REVIEW */}
              {step === 'review' && (
                <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-xl font-bold text-surface-900 mb-6">Review Your Order</h2>

                  {/* Items */}
                  <div className="bg-white rounded-2xl border border-surface-200 p-5 mb-5">
                    <h3 className="text-sm font-bold text-surface-800 mb-4">Items ({items.length})</h3>
                    <div className="space-y-3">
                      {items.map(item => (
                        <div key={item.id} className="flex items-center justify-between py-2 border-b border-surface-50 last:border-0">
                          <div>
                            <p className="text-sm font-medium text-surface-800">{item.productName}</p>
                            <p className="text-[10px] text-surface-400">{item.size} • {item.paper} • Qty: {item.quantity}</p>
                          </div>
                          <span className="text-sm font-bold text-surface-800">{formatCurrency(item.unitPrice * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Address */}
                  <div className="bg-white rounded-2xl border border-surface-200 p-5 mb-5">
                    <h3 className="text-sm font-bold text-surface-800 mb-2">Shipping To</h3>
                    <p className="text-sm text-surface-600">{MOCK_ADDRESSES[selectedAddress].firstName} {MOCK_ADDRESSES[selectedAddress].lastName}</p>
                    <p className="text-xs text-surface-400">{MOCK_ADDRESSES[selectedAddress].line1}, {MOCK_ADDRESSES[selectedAddress].city}, {MOCK_ADDRESSES[selectedAddress].state} {MOCK_ADDRESSES[selectedAddress].zip}</p>
                  </div>

                  {/* Payment */}
                  <div className="bg-white rounded-2xl border border-surface-200 p-5 mb-6">
                    <h3 className="text-sm font-bold text-surface-800 mb-2">Payment</h3>
                    <p className="text-sm text-surface-600">{paymentMethod === 'card' ? 'Credit Card •••• 4242' : 'PayPal'}</p>
                  </div>

                  <div className="flex gap-3">
                    <button onClick={() => setStep('payment')} className="px-6 py-3.5 border border-surface-200 text-surface-600 font-semibold rounded-xl hover:bg-surface-50 transition-all text-sm">Back</button>
                    <button onClick={handlePlaceOrder} disabled={processing}
                      className="flex-1 px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/20 transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-60">
                      {processing ? (
                        <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
                      ) : (
                        <><Lock size={14} /> Place Order — {formatCurrency(getTotal())}</>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <div className="sticky top-24 bg-white rounded-2xl border border-surface-200 p-6">
              <h3 className="text-lg font-bold text-surface-900 mb-5">Order Summary</h3>
              <div className="space-y-2 mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-xs">
                    <span className="text-surface-500 truncate mr-2">{item.productName} × {item.quantity}</span>
                    <span className="font-medium text-surface-700 flex-shrink-0">{formatCurrency(item.unitPrice * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-surface-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-surface-400">Subtotal</span><span className="text-surface-700">{formatCurrency(getSubtotal())}</span></div>
                <div className="flex justify-between"><span className="text-surface-400">Tax</span><span className="text-surface-700">{formatCurrency(getTax())}</span></div>
                <div className="flex justify-between"><span className="text-surface-400">Shipping</span><span className="text-surface-700">{getShipping() === 0 ? 'Free' : formatCurrency(getShipping())}</span></div>
                {getDiscount() > 0 && <div className="flex justify-between"><span className="text-emerald-600">Discount</span><span className="text-emerald-600">-{formatCurrency(getDiscount())}</span></div>}
              </div>
              <div className="border-t border-surface-100 pt-3 mt-3 flex justify-between text-lg font-bold">
                <span>Total</span><span className="text-brand-600">{formatCurrency(getTotal())}</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[10px] text-surface-400">
                <Truck size={12} /> Estimated delivery: 5-7 business days
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
