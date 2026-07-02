// ============================================================
// PrintCraft Platform — Homepage
// ============================================================

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Star, Zap, Truck, Shield, Palette,
  Upload, ExternalLink, CreditCard, Newspaper, BookOpen,
  Image, Sticker, Flag, Shirt, Coffee, Tag, Package, Mail,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/data/mockProducts';
import { TEMPLATES } from '@/data/mockTemplates';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  business: CreditCard, marketing: Newspaper, events: Star,
  stationery: Tag, photo: Image, apparel: Shirt,
  promotional: Coffee, packaging: Package,
};

const HERO_STATS = [
  { value: '50K+', label: 'Happy Customers' },
  { value: '200+', label: 'Templates' },
  { value: '99.9%', label: 'Satisfaction' },
  { value: '24h', label: 'Fast Turnaround' },
];

const HOW_IT_WORKS = [
  { step: 1, title: 'Choose Your Product', desc: 'Select from our wide range of premium print products.', icon: Package, color: 'from-blue-500 to-cyan-500' },
  { step: 2, title: 'Design or Upload', desc: 'Use our studio, pick a template, or upload your artwork.', icon: Palette, color: 'from-brand-500 to-purple-500' },
  { step: 3, title: 'Order & Receive', desc: 'Configure options, checkout, and receive at your doorstep.', icon: Truck, color: 'from-emerald-500 to-teal-500' },
];

const TRUST_BADGES = [
  { icon: Zap, title: 'Fast Turnaround', desc: 'Most orders ship in 2-5 business days' },
  { icon: Shield, title: 'Quality Guarantee', desc: '100% satisfaction or free reprints' },
  { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
  { icon: Star, title: 'Premium Materials', desc: 'Only the finest papers and inks' },
];

const TESTIMONIALS = [
  { name: 'Sarah Chen', role: 'Marketing Director', text: 'The quality of the business cards exceeded our expectations. The design studio is incredibly intuitive!', rating: 5 },
  { name: 'Michael Brown', role: 'Startup Founder', text: 'We ordered 5000 flyers and the colors were absolutely stunning. Fast delivery too!', rating: 5 },
  { name: 'Emily Rodriguez', role: 'Event Planner', text: 'I use PrintCraft for all my event materials. The template library saves me hours of design work.', rating: 5 },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-surface-950 via-surface-900 to-brand-950 text-white">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28 lg:py-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-brand-500/20 border border-brand-500/30 rounded-full text-xs font-semibold text-brand-300 mb-6">
                <Zap size={12} /> Professional Web-to-Print Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
            >
              Design & Print
              <br />
              <span className="bg-gradient-to-r from-brand-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Beautiful Products
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-surface-300 mb-8 max-w-xl leading-relaxed"
            >
              From business cards to banners, design stunning print materials with our powerful studio.
              Choose templates, upload artwork, or create from scratch.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-12"
            >
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-xl shadow-lg shadow-brand-600/25 hover:shadow-brand-500/30 transition-all text-sm"
              >
                Start Designing <ArrowRight size={16} />
              </Link>
              <Link
                to="/templates"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 transition-all text-sm"
              >
                Browse Templates
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {HERO_STATS.map(stat => (
                <div key={stat.label}>
                  <div className="text-2xl font-extrabold text-white">{stat.value}</div>
                  <div className="text-xs text-surface-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== PRODUCT CATEGORIES ========== */}
      <section className="py-20 bg-surface-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-surface-900 mb-3">Shop by Category</h2>
            <p className="text-surface-500 max-w-lg mx-auto">Find the perfect print product for every occasion</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {PRODUCT_CATEGORIES.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.id] || Package;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    to={`/catalog?category=${cat.slug}`}
                    className="group flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-surface-200 hover:border-brand-300 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 group-hover:from-brand-100 group-hover:to-brand-200 flex items-center justify-center mb-4 transition-colors">
                      <Icon size={24} className="text-brand-600" />
                    </div>
                    <h3 className="text-sm font-semibold text-surface-800 group-hover:text-brand-700 mb-1 transition-colors">{cat.name}</h3>
                    <p className="text-[11px] text-surface-400">{cat.productCount} products</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== POPULAR TEMPLATES ========== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-surface-900 mb-2">Popular Templates</h2>
              <p className="text-surface-500">Start with a professional design and customize it</p>
            </div>
            <Link to="/templates" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors">
              View All <ArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {TEMPLATES.slice(0, 12).map((tmpl, idx) => (
              <motion.div
                key={tmpl.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.03 }}
              >
                <Link
                  to={`/design-method/${tmpl.productType}?template=${tmpl.id}`}
                  className="group block bg-white rounded-2xl border border-surface-200 overflow-hidden hover:shadow-lg hover:border-brand-200 transition-all duration-300"
                >
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <div
                      className="absolute inset-0 transition-transform duration-300 group-hover:scale-105"
                      style={{
                        background: `linear-gradient(135deg, ${tmpl.colors[0]}22, ${tmpl.colors[1]}33)`,
                      }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-2/3 space-y-2">
                          <div className="h-3 rounded-full" style={{ background: tmpl.colors[0], width: '80%' }} />
                          <div className="h-2 rounded-full bg-surface-200" style={{ width: '100%' }} />
                          <div className="h-2 rounded-full bg-surface-200" style={{ width: '60%' }} />
                          <div className="mt-3 h-8 rounded-lg" style={{ background: `${tmpl.colors[0]}33`, width: '50%' }} />
                        </div>
                      </div>
                    </div>
                    {tmpl.premium && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 bg-amber-400 text-amber-900 text-[9px] font-bold rounded-full">PRO</span>
                    )}
                  </div>
                  <div className="p-3">
                    <h4 className="text-xs font-semibold text-surface-800 truncate">{tmpl.name}</h4>
                    <p className="text-[10px] text-surface-400 capitalize mt-0.5">{tmpl.category}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link to="/templates" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
              View All Templates <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== DESIGN METHODS ========== */}
      <section className="py-20 bg-gradient-to-br from-brand-50 via-purple-50/50 to-cyan-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-surface-900 mb-3">Three Ways to Create</h2>
            <p className="text-surface-500 max-w-lg mx-auto">Choose the design method that works best for you</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Palette, title: 'Design with Templates', desc: 'Browse hundreds of professional templates and customize them in our powerful design studio.', cta: 'Browse Templates', href: '/templates', gradient: 'from-brand-500 to-purple-500' },
              { icon: Upload, title: 'Upload Your Artwork', desc: 'Have a print-ready design? Upload PDF, AI, PSD, or image files and we\'ll handle the rest.', cta: 'Upload Files', href: '/upload', gradient: 'from-emerald-500 to-teal-500' },
              { icon: ExternalLink, title: 'Import from Canva', desc: 'Connect your Canva account and import designs directly into our platform.', cta: 'Connect Canva', href: '/canva-import', gradient: 'from-purple-500 to-pink-500' },
            ].map((method, idx) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link
                  to={method.href}
                  className="group block h-full p-8 bg-white rounded-2xl border border-surface-200 hover:border-brand-200 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${method.gradient} flex items-center justify-center mb-5 shadow-lg`}>
                    <method.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-surface-900 mb-2 group-hover:text-brand-700 transition-colors">{method.title}</h3>
                  <p className="text-sm text-surface-500 mb-6 leading-relaxed">{method.desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2 transition-all">
                    {method.cta} <ArrowRight size={14} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="text-3xl font-bold text-surface-900 mb-3">How It Works</h2>
            <p className="text-surface-500">Three simple steps to stunning print products</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-blue-200 via-brand-200 to-emerald-200" />

            {HOW_IT_WORKS.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="relative text-center"
              >
                <div className={`w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-5 shadow-lg relative z-10`}>
                  <step.icon size={36} className="text-white" />
                </div>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-100 text-xs font-bold text-surface-600 mb-3">
                  {step.step}
                </span>
                <h3 className="text-lg font-bold text-surface-900 mb-2">{step.title}</h3>
                <p className="text-sm text-surface-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TRUST BADGES ========== */}
      <section className="py-16 bg-surface-50 border-y border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_BADGES.map((badge, idx) => (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="flex items-start gap-4 p-4"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-100 flex items-center justify-center flex-shrink-0">
                  <badge.icon size={20} className="text-brand-600" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-surface-900 mb-0.5">{badge.title}</h4>
                  <p className="text-xs text-surface-500">{badge.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-surface-900 mb-3">Loved by Thousands</h2>
            <p className="text-surface-500">See what our customers are saying</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-white rounded-2xl border border-surface-200 hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-surface-600 mb-5 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-purple-500 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{t.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-surface-900">{t.name}</p>
                    <p className="text-xs text-surface-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-20 bg-gradient-to-br from-brand-600 via-brand-700 to-purple-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Create Something Amazing?</h2>
            <p className="text-brand-100 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of businesses and individuals who trust PrintCraft for their printing needs.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-700 font-bold rounded-xl shadow-lg hover:shadow-xl transition-shadow text-sm"
              >
                Browse Products <ArrowRight size={16} />
              </Link>
              <Link
                to="/studio"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/15 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/25 transition-all text-sm"
              >
                Open Design Studio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
