// ============================================================
// PrintCraft Platform — Canva Import Page
// ============================================================

import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronRight, ArrowRight, Loader2, CheckCircle2, Link2, Palette } from 'lucide-react';

type ImportStep = 'connect' | 'importing' | 'preview';

export function CanvaImportPage() {
  const [searchParams] = useSearchParams();
  const productSlug = searchParams.get('product') || '';
  const navigate = useNavigate();
  const [step, setStep] = useState<ImportStep>('connect');
  const [designUrl, setDesignUrl] = useState('');

  const handleConnect = () => {
    if (!designUrl.trim()) return;
    setStep('importing');
    setTimeout(() => setStep('preview'), 3000);
  };

  return (
    <div className="min-h-screen bg-surface-50">
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-surface-400">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            {productSlug && (<><Link to={`/design-method/${productSlug}`} className="hover:text-brand-600 transition-colors">Design Method</Link><ChevronRight size={12} /></>)}
            <span className="text-surface-700 font-medium">Import from Canva</span>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        {/* Step: Connect */}
        {step === 'connect' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6 shadow-xl">
              <ExternalLink size={36} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-surface-900 mb-3">Import from Canva</h1>
            <p className="text-surface-500 mb-10 max-w-md mx-auto">Paste your Canva design share link below to import it into our platform for review and printing.</p>

            <div className="bg-white rounded-2xl border border-surface-200 p-8 text-left mb-8">
              <h3 className="text-sm font-bold text-surface-800 mb-4">How to get your Canva share link:</h3>
              <ol className="space-y-3 mb-8">
                {[
                  'Open your design in Canva',
                  'Click "Share" in the top-right corner',
                  'Click "Copy link" or "Share link"',
                  'Paste the link below',
                ].map((s, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-surface-600">
                    <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-700 text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>

              <div className="relative">
                <Link2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400" />
                <input
                  type="url"
                  value={designUrl}
                  onChange={e => setDesignUrl(e.target.value)}
                  placeholder="https://www.canva.com/design/..."
                  className="w-full pl-11 pr-4 py-3.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
                />
              </div>
            </div>

            <button
              onClick={handleConnect}
              disabled={!designUrl.trim()}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-xl shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed text-sm flex items-center gap-2 mx-auto"
            >
              Import Design <ArrowRight size={16} />
            </button>

            <div className="mt-8 p-4 bg-purple-50/50 rounded-xl border border-purple-100">
              <p className="text-xs text-purple-700">
                <strong>Note:</strong> This is a UI preview. In production, this would connect to the Canva API to fetch your design data and convert it for our editor.
              </p>
            </div>
          </motion.div>
        )}

        {/* Step: Importing */}
        {step === 'importing' && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center mb-6">
              <Loader2 size={36} className="text-purple-600 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-surface-900 mb-3">Importing Your Design</h2>
            <p className="text-surface-500 mb-8">Fetching design data from Canva...</p>
            <div className="max-w-xs mx-auto">
              <div className="h-2 bg-surface-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.5, ease: 'easeInOut' }}
                />
              </div>
              <div className="mt-4 space-y-2">
                {['Connecting to Canva...', 'Fetching design elements...', 'Converting to print format...'].map((msg, i) => (
                  <motion.p
                    key={msg}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.8 }}
                    className="text-xs text-surface-400"
                  >
                    {msg}
                  </motion.p>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step: Preview */}
        {step === 'preview' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center mb-6">
              <CheckCircle2 size={36} className="text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-surface-900 mb-3">Design Imported Successfully!</h2>
            <p className="text-surface-500 mb-8">Your Canva design has been converted and is ready for review.</p>

            {/* Preview Card */}
            <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden mb-8 max-w-md mx-auto">
              <div className="aspect-[4/3] bg-gradient-to-br from-purple-100 to-pink-50 flex items-center justify-center">
                <div className="w-2/3 space-y-2.5">
                  <div className="h-4 rounded-full bg-purple-300" style={{ width: '70%' }} />
                  <div className="h-2.5 rounded-full bg-surface-200" />
                  <div className="h-2.5 rounded-full bg-surface-200" style={{ width: '80%' }} />
                  <div className="mt-4 h-10 rounded-lg bg-purple-200/60" style={{ width: '50%' }} />
                </div>
              </div>
              <div className="p-4 text-left">
                <h4 className="text-sm font-bold text-surface-800">Imported Canva Design</h4>
                <div className="flex items-center gap-4 mt-2 text-[10px] text-surface-400">
                  <span>3 elements imported</span>
                  <span>2 text layers</span>
                  <span>1 image</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate('/editor')}
                className="px-8 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg transition-all text-sm flex items-center gap-2 justify-center"
              >
                <Palette size={16} /> Edit in Design Studio
              </button>
              <button
                onClick={() => setStep('connect')}
                className="px-6 py-3.5 bg-white text-surface-600 font-semibold rounded-xl border border-surface-200 hover:border-surface-300 transition-all text-sm"
              >
                Import Another
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
