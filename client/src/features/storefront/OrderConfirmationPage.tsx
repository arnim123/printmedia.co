// ============================================================
// PrintCraft Platform — Order Confirmation Page
// ============================================================

import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, ArrowRight, Printer, Copy, Mail } from 'lucide-react';
import { useState } from 'react';

export function OrderConfirmationPage() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('order') || 'ORD-DEMO-001';
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-surface-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="w-full max-w-lg"
      >
        <div className="bg-white rounded-3xl shadow-xl border border-surface-200 overflow-hidden">
          {/* Success Header */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 px-8 py-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="relative"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-5 backdrop-blur-sm">
                <CheckCircle2 size={40} className="text-white" />
              </div>
              <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
              <p className="text-emerald-100 text-sm">Thank you for your order. We're getting it ready!</p>
            </motion.div>
          </div>

          {/* Order Details */}
          <div className="px-8 py-8">
            <div className="text-center mb-8">
              <p className="text-xs text-surface-400 mb-1">Order Number</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-xl font-bold text-surface-900 font-mono">{orderId}</span>
                <button onClick={handleCopy} className="p-1.5 hover:bg-surface-100 rounded-lg transition-colors">
                  {copied ? <CheckCircle2 size={14} className="text-emerald-500" /> : <Copy size={14} className="text-surface-400" />}
                </button>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-4 mb-8">
              {[
                { icon: CheckCircle2, title: 'Order Confirmed', desc: 'Your order has been received', time: 'Just now', active: true, done: true },
                { icon: Printer, title: 'In Production', desc: 'Your items will be printed soon', time: 'Within 24 hours', active: false, done: false },
                { icon: Package, title: 'Shipped', desc: 'Tracking number will be emailed', time: 'Est. 3-5 days', active: false, done: false },
                { icon: Mail, title: 'Delivered', desc: 'Right to your doorstep', time: 'Est. 5-7 days', active: false, done: false },
              ].map((step, idx) => (
                <div key={step.title} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.done ? 'bg-emerald-100' : 'bg-surface-100'
                    }`}>
                      <step.icon size={16} className={step.done ? 'text-emerald-600' : 'text-surface-400'} />
                    </div>
                    {idx < 3 && <div className={`w-0.5 h-8 mt-1 ${step.done ? 'bg-emerald-200' : 'bg-surface-200'}`} />}
                  </div>
                  <div>
                    <h4 className={`text-sm font-semibold ${step.done ? 'text-surface-900' : 'text-surface-400'}`}>{step.title}</h4>
                    <p className="text-xs text-surface-400">{step.desc}</p>
                    <p className="text-[10px] text-surface-300 mt-0.5">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-blue-50/50 rounded-xl p-4 mb-6 border border-blue-100">
              <p className="text-xs text-blue-700">
                <strong>Confirmation email sent!</strong> We've sent order details and tracking information to your email address.
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Link to="/account?tab=orders"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg transition-all text-sm">
                Track Your Order <ArrowRight size={16} />
              </Link>
              <Link to="/catalog"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-surface-200 hover:border-surface-300 text-surface-700 font-semibold rounded-xl transition-all text-sm">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
