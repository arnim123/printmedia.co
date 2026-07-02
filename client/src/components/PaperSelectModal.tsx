// ============================================================
// PrintCraft Platform — Paper Selection Modal
// Reusable modal for choosing paper type before checkout
// ============================================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';

export interface PaperOption {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  badge?: string;
  features: string[];
  gradient: string;
}

const PAPER_OPTIONS: PaperOption[] = [
  {
    id: 'standard',
    name: 'Standard',
    description: 'High-quality uncoated paper with a natural look and feel.',
    priceLabel: 'From $0.08/unit',
    features: ['170gsm weight', 'Smooth uncoated finish', 'Great for everyday printing'],
    gradient: 'from-surface-200 to-surface-100',
  },
  {
    id: 'premium-glossy',
    name: 'Premium Glossy',
    description: 'Vibrant, high-shine finish that makes colors pop.',
    priceLabel: 'From $0.14/unit',
    badge: 'Popular',
    features: ['300gsm weight', 'High-gloss UV coating', 'Rich, vibrant color output'],
    gradient: 'from-blue-100 to-cyan-50',
  },
  {
    id: 'premium-matte',
    name: 'Premium Matte',
    description: 'Elegant, non-reflective finish with a luxurious soft touch.',
    priceLabel: 'From $0.16/unit',
    badge: 'Premium',
    features: ['350gsm weight', 'Soft-touch lamination', 'Fingerprint resistant'],
    gradient: 'from-purple-100 to-pink-50',
  },
  {
    id: 'recycled',
    name: 'Eco Recycled',
    description: 'Sustainably sourced recycled stock with a textured finish.',
    priceLabel: 'From $0.12/unit',
    badge: 'Eco',
    features: ['250gsm weight', '100% recycled paper', 'Natural speckle texture'],
    gradient: 'from-emerald-100 to-teal-50',
  },
];

interface PaperSelectModalProps {
  open: boolean;
  onClose: () => void;
  productName?: string;
}

export function PaperSelectModal({ open, onClose, productName = 'Your Design' }: PaperSelectModalProps) {
  const [selected, setSelected] = useState('premium-glossy');
  const navigate = useNavigate();
  const addItem = useCartStore(s => s.addItem);

  const handleNext = () => {
    const paper = PAPER_OPTIONS.find(p => p.id === selected)!;
    addItem({
      id: `cart-${Date.now()}`,
      productId: 'custom-design',
      productName,
      productSlug: 'custom-design',
      size: 'Standard',
      paper: paper.name,
      paperGsm: paper.id === 'standard' ? 170 : paper.id === 'premium-glossy' ? 300 : paper.id === 'premium-matte' ? 350 : 250,
      finish: paper.id === 'premium-glossy' ? 'Gloss UV' : paper.id === 'premium-matte' ? 'Soft Touch' : 'Standard',
      lamination: paper.id === 'premium-matte' ? 'Matte Lamination' : 'No Lamination',
      sides: 'single',
      quantity: 100,
      unitPrice: paper.id === 'standard' ? 0.08 : paper.id === 'premium-glossy' ? 0.14 : paper.id === 'premium-matte' ? 0.16 : 0.12,
      thumbnail: '',
    });
    onClose();
    navigate('/cart');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="bg-white rounded-3xl shadow-modal w-full max-w-2xl overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-surface-100">
              <div>
                <h2 className="text-xl font-bold text-surface-900">Choose Paper Type</h2>
                <p className="text-xs text-surface-400 mt-0.5">Select the paper stock for your print order</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-surface-100 rounded-xl transition-colors">
                <X size={18} className="text-surface-400" />
              </button>
            </div>

            {/* Paper Options */}
            <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
              {PAPER_OPTIONS.map(paper => (
                <button
                  key={paper.id}
                  onClick={() => setSelected(paper.id)}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 relative overflow-hidden ${
                    selected === paper.id
                      ? 'border-brand-500 bg-brand-50/50 shadow-md shadow-brand-500/10'
                      : 'border-surface-200 hover:border-surface-300 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-4 relative">
                    {/* Paper Swatch */}
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${paper.gradient} flex items-center justify-center flex-shrink-0 border border-surface-200`}>
                      <div className="w-8 h-10 rounded bg-white/80 shadow-sm border border-surface-100" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-base font-bold text-surface-900">{paper.name}</h4>
                        {paper.badge && (
                          <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                            paper.badge === 'Popular' ? 'bg-blue-100 text-blue-700' :
                            paper.badge === 'Premium' ? 'bg-purple-100 text-purple-700' :
                            'bg-emerald-100 text-emerald-700'
                          }`}>
                            {paper.badge === 'Premium' && <Sparkles size={9} className="inline mr-0.5" />}
                            {paper.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-surface-500 mb-2">{paper.description}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1">
                        {paper.features.map(f => (
                          <span key={f} className="flex items-center gap-1 text-[11px] text-surface-400">
                            <Check size={10} className="text-brand-500" />{f}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price + Check */}
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold text-surface-800">{paper.priceLabel}</p>
                      <div className={`mt-2 w-5 h-5 rounded-full border-2 flex items-center justify-center ml-auto transition-all ${
                        selected === paper.id ? 'border-brand-500 bg-brand-500' : 'border-surface-300'
                      }`}>
                        {selected === paper.id && <Check size={12} className="text-white" />}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-surface-100 bg-surface-50/50 flex items-center justify-between">
              <button onClick={onClose} className="px-5 py-2.5 text-sm font-semibold text-surface-600 hover:bg-surface-100 rounded-xl transition-colors">
                Cancel
              </button>
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/20 transition-all text-sm flex items-center gap-2"
              >
                Add to Cart <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
