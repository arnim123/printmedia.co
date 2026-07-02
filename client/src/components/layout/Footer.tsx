// ============================================================
// PrintCraft Platform — Footer Component
// ============================================================

import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const FOOTER_LINKS = {
  Products: [
    { label: 'Business Cards', href: '/product/business-cards' },
    { label: 'Flyers', href: '/product/flyers' },
    { label: 'Brochures', href: '/product/brochures' },
    { label: 'Stickers', href: '/product/stickers' },
    { label: 'Banners', href: '/product/banners' },
    { label: 'All Products', href: '/catalog' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Partners', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'Shipping Info', href: '#' },
    { label: 'Returns Policy', href: '#' },
    { label: 'File Guidelines', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Accessibility', href: '#' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-surface-900 text-surface-300">
      {/* Newsletter */}
      <div className="border-b border-surface-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Stay in the loop</h3>
              <p className="text-sm text-surface-400">Get exclusive offers, design tips, and new product alerts.</p>
            </div>
            <form className="flex gap-2 w-full md:w-auto" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2.5 bg-surface-800 border border-surface-700 rounded-xl text-sm text-white placeholder-surface-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 w-full md:w-72 transition-all"
              />
              <button className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold rounded-xl transition-colors flex-shrink-0">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <span className="text-white text-xs font-bold">P</span>
              </div>
              <div>
                <span className="text-base font-bold text-white">Print</span>
                <span className="text-base font-bold text-brand-400">Craft</span>
              </div>
            </Link>
            <p className="text-xs text-surface-400 mb-4 leading-relaxed">
              Professional web-to-print solutions for businesses and individuals. Design, customize, and order premium print products.
            </p>
            <div className="space-y-2">
              <a href="mailto:hello@printcraft.com" className="flex items-center gap-2 text-xs text-surface-400 hover:text-brand-400 transition-colors">
                <Mail size={14} /> hello@printcraft.com
              </a>
              <a href="tel:+14155550100" className="flex items-center gap-2 text-xs text-surface-400 hover:text-brand-400 transition-colors">
                <Phone size={14} /> +1 (415) 555-0100
              </a>
              <span className="flex items-center gap-2 text-xs text-surface-400">
                <MapPin size={14} /> San Francisco, CA
              </span>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-xs text-surface-400 hover:text-brand-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-surface-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-500">
            © {new Date().getFullYear()} PrintCraft. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-surface-500">Payment Methods:</span>
            <div className="flex items-center gap-2 text-surface-400">
              <span className="px-2 py-1 bg-surface-800 rounded text-[10px] font-semibold">VISA</span>
              <span className="px-2 py-1 bg-surface-800 rounded text-[10px] font-semibold">MC</span>
              <span className="px-2 py-1 bg-surface-800 rounded text-[10px] font-semibold">AMEX</span>
              <span className="px-2 py-1 bg-surface-800 rounded text-[10px] font-semibold">PayPal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
