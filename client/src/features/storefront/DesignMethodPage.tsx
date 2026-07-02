// ============================================================
// PrintCraft Platform — Design Method Chooser Page
// ============================================================

import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Palette, Upload, ExternalLink, ArrowRight, ChevronRight } from 'lucide-react';
import { getStorefrontProduct } from '@/data/mockProducts';

export function DesignMethodPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = getStorefrontProduct(slug || '');
  const productName = product?.name || 'Product';

  const methods = [
    {
      id: 'templates',
      icon: Palette,
      title: 'Browse Templates',
      description: 'Choose from hundreds of professionally designed templates. Customize colors, text, images, and more in our powerful design studio.',
      features: ['200+ professional templates', 'Fully customizable', 'Industry-specific designs', 'Free & premium options'],
      cta: 'Browse Templates',
      gradient: 'from-brand-500 to-purple-600',
      bgGlow: 'bg-brand-500/10',
      onClick: () => navigate(`/templates?product=${slug}`),
    },
    {
      id: 'upload',
      icon: Upload,
      title: 'Upload Your Artwork',
      description: 'Already have a print-ready design? Upload your file and we\'ll validate it for print quality before you proceed.',
      features: ['PDF, AI, PSD, PNG, JPG, SVG, EPS', 'Automatic file validation', 'Resolution & bleed check', 'Preview before ordering'],
      cta: 'Upload File',
      gradient: 'from-emerald-500 to-teal-600',
      bgGlow: 'bg-emerald-500/10',
      onClick: () => navigate(`/upload?product=${slug}`),
    },
    {
      id: 'canva',
      icon: ExternalLink,
      title: 'Import from Canva',
      description: 'Connect your Canva account and import designs directly. Review and fine-tune in our studio before ordering.',
      features: ['Direct Canva integration', 'One-click import', 'Edit in our studio', 'Maintain design quality'],
      cta: 'Connect Canva',
      gradient: 'from-purple-500 to-pink-600',
      bgGlow: 'bg-purple-500/10',
      onClick: () => navigate(`/canva-import?product=${slug}`),
    },
  ];

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-surface-400">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/catalog" className="hover:text-brand-600 transition-colors">Products</Link>
            <ChevronRight size={12} />
            {product && (
              <>
                <Link to={`/product/${slug}`} className="hover:text-brand-600 transition-colors">{productName}</Link>
                <ChevronRight size={12} />
              </>
            )}
            <span className="text-surface-700 font-medium">Choose Design Method</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl font-bold text-surface-900 mb-3">
            How would you like to design your {productName}?
          </h1>
          <p className="text-surface-500 max-w-lg mx-auto">
            Choose your preferred design method. All options open in our Design Studio for final review and editing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {methods.map((method, idx) => (
            <motion.button
              key={method.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={method.onClick}
              className="group relative text-left p-8 bg-white rounded-2xl border-2 border-surface-200 hover:border-brand-300 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Background glow */}
              <div className={`absolute -top-20 -right-20 w-40 h-40 ${method.bgGlow} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity`} />

              <div className="relative">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${method.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <method.icon size={28} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-surface-900 mb-2 group-hover:text-brand-700 transition-colors">
                  {method.title}
                </h3>
                <p className="text-sm text-surface-500 mb-6 leading-relaxed">
                  {method.description}
                </p>

                <ul className="space-y-2 mb-8">
                  {method.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-surface-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <span className={`inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r ${method.gradient} text-white text-sm font-semibold rounded-xl shadow-md group-hover:gap-3 transition-all`}>
                  {method.cta} <ArrowRight size={14} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Or start blank */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-sm text-surface-400 mb-3">Or</p>
          <Link
            to="/editor"
            className="inline-flex items-center gap-2 px-6 py-3 bg-surface-900 hover:bg-surface-800 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            <Palette size={16} />
            Start from Blank Canvas
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
