// ============================================================
// PrintCraft Admin — Content Management Page
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Edit2, Eye, Globe, Image, Plus, Megaphone, BookOpen, HelpCircle } from 'lucide-react';

const PAGES = [
  { id: 'home', title: 'Home Page', slug: '/', status: 'published', lastEdited: '2 hours ago', sections: 5 },
  { id: 'about', title: 'About Us', slug: '/about', status: 'published', lastEdited: '1 week ago', sections: 3 },
  { id: 'faq', title: 'FAQ', slug: '/faq', status: 'published', lastEdited: '3 days ago', sections: 8 },
  { id: 'contact', title: 'Contact', slug: '/contact', status: 'published', lastEdited: '2 weeks ago', sections: 2 },
  { id: 'terms', title: 'Terms & Conditions', slug: '/terms', status: 'published', lastEdited: '1 month ago', sections: 1 },
  { id: 'privacy', title: 'Privacy Policy', slug: '/privacy', status: 'published', lastEdited: '1 month ago', sections: 1 },
  { id: 'shipping', title: 'Shipping Policy', slug: '/shipping', status: 'draft', lastEdited: '5 days ago', sections: 2 },
];

const BANNERS = [
  { id: 'b1', title: 'Summer Sale — 20% Off', placement: 'Homepage Hero', status: 'active', ctr: '4.2%' },
  { id: 'b2', title: 'Free Shipping Over $80', placement: 'Top Banner', status: 'active', ctr: '2.8%' },
  { id: 'b3', title: 'New Templates Available', placement: 'Catalog Top', status: 'scheduled', ctr: '—' },
  { id: 'b4', title: 'Black Friday Preview', placement: 'Homepage Hero', status: 'draft', ctr: '—' },
];

const BLOG_POSTS = [
  { id: 'bp1', title: '10 Business Card Design Tips', author: 'Admin', status: 'published', date: 'Jun 28, 2025', views: 1240 },
  { id: 'bp2', title: 'How to Choose the Right Paper', author: 'Admin', status: 'published', date: 'Jun 20, 2025', views: 890 },
  { id: 'bp3', title: 'Print vs Digital Marketing', author: 'Sarah C.', status: 'published', date: 'Jun 15, 2025', views: 2100 },
  { id: 'bp4', title: 'Preparing Files for Print', author: 'Admin', status: 'draft', date: 'Jul 1, 2025', views: 0 },
];

export function AdminContentPage() {
  const [activeSection, setActiveSection] = useState<'pages' | 'banners' | 'blog'>('pages');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Content Management</h1>
          <p className="text-sm text-surface-500">Manage pages, banners, and blog posts</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
          <Plus size={16} /> New Content
        </button>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-2">
        {([
          { key: 'pages' as const, label: 'Pages', icon: FileText },
          { key: 'banners' as const, label: 'Banners', icon: Megaphone },
          { key: 'blog' as const, label: 'Blog Posts', icon: BookOpen },
        ]).map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveSection(tab.key)}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border transition-colors ${
              activeSection === tab.key ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-surface-600 border-surface-200 hover:border-surface-300'
            }`}
          >
            <tab.icon size={14} /> {tab.label}
          </button>
        ))}
      </div>

      {/* Pages */}
      {activeSection === 'pages' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead><tr className="bg-surface-50/50 text-surface-500 font-semibold text-xs uppercase tracking-wider border-b border-surface-100"><th className="px-5 py-3">Page</th><th className="px-5 py-3">Slug</th><th className="px-5 py-3">Sections</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Last Edited</th><th className="px-5 py-3 text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-surface-100">
              {PAGES.map(page => (
                <tr key={page.id} className="hover:bg-surface-50/50 group">
                  <td className="px-5 py-3 font-semibold text-surface-800 flex items-center gap-2"><Globe size={14} className="text-brand-500" /> {page.title}</td>
                  <td className="px-5 py-3 font-mono text-xs text-surface-500">{page.slug}</td>
                  <td className="px-5 py-3 text-surface-600">{page.sections}</td>
                  <td className="px-5 py-3"><span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${page.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{page.status.charAt(0).toUpperCase() + page.status.slice(1)}</span></td>
                  <td className="px-5 py-3 text-surface-400 text-xs">{page.lastEdited}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 hover:bg-surface-100 rounded-lg"><Eye size={13} className="text-surface-400" /></button>
                      <button className="p-1.5 hover:bg-surface-100 rounded-lg"><Edit2 size={13} className="text-surface-400" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {/* Banners */}
      {activeSection === 'banners' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid sm:grid-cols-2 gap-4">
          {BANNERS.map(banner => (
            <div key={banner.id} className="bg-white rounded-2xl border border-surface-200 p-5 group hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${banner.status === 'active' ? 'bg-emerald-100 text-emerald-700' : banner.status === 'scheduled' ? 'bg-blue-100 text-blue-700' : 'bg-surface-100 text-surface-400'}`}>
                  {banner.status.charAt(0).toUpperCase() + banner.status.slice(1)}
                </span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 hover:bg-surface-100 rounded-lg"><Edit2 size={13} className="text-surface-400" /></button>
                </div>
              </div>
              <h4 className="text-sm font-bold text-surface-800 mb-1">{banner.title}</h4>
              <div className="flex items-center justify-between text-xs text-surface-400">
                <span>📍 {banner.placement}</span>
                <span>CTR: <span className="font-semibold text-surface-600">{banner.ctr}</span></span>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Blog */}
      {activeSection === 'blog' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead><tr className="bg-surface-50/50 text-surface-500 font-semibold text-xs uppercase tracking-wider border-b border-surface-100"><th className="px-5 py-3">Title</th><th className="px-5 py-3">Author</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Views</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-surface-100">
              {BLOG_POSTS.map(post => (
                <tr key={post.id} className="hover:bg-surface-50/50 group">
                  <td className="px-5 py-3 font-semibold text-surface-800">{post.title}</td>
                  <td className="px-5 py-3 text-surface-600">{post.author}</td>
                  <td className="px-5 py-3 text-surface-500">{post.date}</td>
                  <td className="px-5 py-3 text-surface-600">{post.views > 0 ? post.views.toLocaleString() : '—'}</td>
                  <td className="px-5 py-3"><span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${post.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{post.status.charAt(0).toUpperCase() + post.status.slice(1)}</span></td>
                  <td className="px-5 py-3 text-right"><div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity"><button className="p-1.5 hover:bg-surface-100 rounded-lg"><Edit2 size={13} className="text-surface-400" /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}
    </div>
  );
}
