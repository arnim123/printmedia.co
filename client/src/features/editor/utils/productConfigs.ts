// ============================================================
// PrintCraft Studio — Product Configurations
// Complete library of all supported product types
// ============================================================

import type { ProductConfig } from '@shared/types/product.types';

export const PRODUCT_CONFIGS: ProductConfig[] = [
  // ---- Business & Corporate ----
  {
    id: 'business-card', name: 'Business Cards', slug: 'business-cards',
    category: 'business', icon: 'CreditCard',
    description: 'Standard business cards for professional networking',
    sizes: [
      { id: 'bc-standard', name: 'Standard', width: 88.9, height: 50.8, label: '3.5 × 2 in' },
      { id: 'bc-eu', name: 'European', width: 85, height: 55, label: '85 × 55 mm' },
      { id: 'bc-square', name: 'Square', width: 65, height: 65, label: '65 × 65 mm' },
      { id: 'bc-mini', name: 'Mini', width: 70, height: 28, label: '70 × 28 mm' },
    ],
    defaultSizeId: 'bc-standard', bleed: 3, safeMargin: 5,
    orientation: 'landscape', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 19.99, currency: 'USD' },
  },
  {
    id: 'letterhead', name: 'Letterheads', slug: 'letterheads',
    category: 'business', icon: 'FileText',
    description: 'Professional letterhead for correspondence',
    sizes: [
      { id: 'lh-a4', name: 'A4', width: 210, height: 297, label: '210 × 297 mm' },
      { id: 'lh-letter', name: 'US Letter', width: 215.9, height: 279.4, label: '8.5 × 11 in' },
    ],
    defaultSizeId: 'lh-a4', bleed: 3, safeMargin: 10,
    orientation: 'portrait', supportsFrontBack: false, supportsMultiPage: false,
    maxPages: 1, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 29.99, currency: 'USD' },
  },
  {
    id: 'envelope', name: 'Envelopes', slug: 'envelopes',
    category: 'business', icon: 'Mail',
    description: 'Custom printed envelopes',
    sizes: [
      { id: 'env-dl', name: 'DL', width: 220, height: 110, label: '220 × 110 mm' },
      { id: 'env-c5', name: 'C5', width: 229, height: 162, label: '229 × 162 mm' },
      { id: 'env-10', name: '#10', width: 241.3, height: 104.8, label: '9.5 × 4.125 in' },
    ],
    defaultSizeId: 'env-dl', bleed: 3, safeMargin: 10,
    orientation: 'landscape', supportsFrontBack: false, supportsMultiPage: false,
    maxPages: 1, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 39.99, currency: 'USD' },
  },
  {
    id: 'id-card', name: 'ID Cards', slug: 'id-cards',
    category: 'business', icon: 'BadgeCheck',
    description: 'Identification and membership cards',
    sizes: [
      { id: 'idc-cr80', name: 'CR80 Standard', width: 85.6, height: 54, label: '85.6 × 54 mm' },
    ],
    defaultSizeId: 'idc-cr80', bleed: 2, safeMargin: 5,
    orientation: 'landscape', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 24.99, currency: 'USD' },
  },

  // ---- Marketing ----
  {
    id: 'flyer', name: 'Flyers', slug: 'flyers',
    category: 'marketing', icon: 'Newspaper',
    description: 'Promotional flyers and leaflets',
    sizes: [
      { id: 'fl-a4', name: 'A4', width: 210, height: 297, label: '210 × 297 mm' },
      { id: 'fl-a5', name: 'A5', width: 148, height: 210, label: '148 × 210 mm' },
      { id: 'fl-dl', name: 'DL', width: 99, height: 210, label: '99 × 210 mm' },
      { id: 'fl-letter', name: 'US Letter', width: 215.9, height: 279.4, label: '8.5 × 11 in' },
      { id: 'fl-half-letter', name: 'Half Letter', width: 139.7, height: 215.9, label: '5.5 × 8.5 in' },
    ],
    defaultSizeId: 'fl-a4', bleed: 3, safeMargin: 10,
    orientation: 'both', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: true,
    pricing: { basePrice: 14.99, currency: 'USD' },
  },
  {
    id: 'brochure', name: 'Brochures', slug: 'brochures',
    category: 'marketing', icon: 'BookOpen',
    description: 'Tri-fold and bi-fold brochures',
    sizes: [
      { id: 'br-a4', name: 'A4 Tri-fold', width: 297, height: 210, label: '297 × 210 mm' },
      { id: 'br-letter', name: 'Letter Tri-fold', width: 279.4, height: 215.9, label: '11 × 8.5 in' },
      { id: 'br-a4-bi', name: 'A4 Bi-fold', width: 420, height: 297, label: '420 × 297 mm' },
    ],
    defaultSizeId: 'br-a4', bleed: 3, safeMargin: 10,
    orientation: 'landscape', supportsFrontBack: true, supportsMultiPage: true,
    maxPages: 6, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 49.99, currency: 'USD' },
  },
  {
    id: 'postcard', name: 'Postcards', slug: 'postcards',
    category: 'marketing', icon: 'Image',
    description: 'Marketing postcards and mailers',
    sizes: [
      { id: 'pc-4x6', name: '4 × 6 in', width: 152.4, height: 101.6, label: '4 × 6 in' },
      { id: 'pc-5x7', name: '5 × 7 in', width: 177.8, height: 127, label: '5 × 7 in' },
      { id: 'pc-a6', name: 'A6', width: 148, height: 105, label: '148 × 105 mm' },
    ],
    defaultSizeId: 'pc-4x6', bleed: 3, safeMargin: 5,
    orientation: 'landscape', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 12.99, currency: 'USD' },
  },
  {
    id: 'menu', name: 'Menus', slug: 'menus',
    category: 'marketing', icon: 'UtensilsCrossed',
    description: 'Restaurant and café menus',
    sizes: [
      { id: 'mn-a4', name: 'A4', width: 210, height: 297, label: '210 × 297 mm' },
      { id: 'mn-a3', name: 'A3', width: 297, height: 420, label: '297 × 420 mm' },
      { id: 'mn-dl', name: 'DL', width: 99, height: 210, label: '99 × 210 mm' },
    ],
    defaultSizeId: 'mn-a4', bleed: 3, safeMargin: 10,
    orientation: 'both', supportsFrontBack: true, supportsMultiPage: true,
    maxPages: 8, defaultDPI: 300, customSizeAllowed: true,
    pricing: { basePrice: 34.99, currency: 'USD' },
  },
  {
    id: 'catalog', name: 'Catalogs', slug: 'catalogs',
    category: 'marketing', icon: 'Library',
    description: 'Multi-page product catalogs',
    sizes: [
      { id: 'cat-a4', name: 'A4', width: 210, height: 297, label: '210 × 297 mm' },
      { id: 'cat-a5', name: 'A5', width: 148, height: 210, label: '148 × 210 mm' },
    ],
    defaultSizeId: 'cat-a4', bleed: 3, safeMargin: 10,
    orientation: 'portrait', supportsFrontBack: false, supportsMultiPage: true,
    maxPages: 48, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 89.99, currency: 'USD' },
  },
  {
    id: 'banner', name: 'Roll-up Banners', slug: 'banners',
    category: 'marketing', icon: 'Flag',
    description: 'Large format roll-up banners and standees',
    sizes: [
      { id: 'bn-33x78', name: '33 × 78 in', width: 838.2, height: 1981.2, label: '33 × 78 in' },
      { id: 'bn-24x63', name: '24 × 63 in', width: 609.6, height: 1600.2, label: '24 × 63 in' },
      { id: 'bn-85x200', name: '85 × 200 cm', width: 850, height: 2000, label: '85 × 200 cm' },
    ],
    defaultSizeId: 'bn-85x200', bleed: 0, safeMargin: 25,
    orientation: 'portrait', supportsFrontBack: false, supportsMultiPage: false,
    maxPages: 1, defaultDPI: 150, customSizeAllowed: true,
    pricing: { basePrice: 79.99, currency: 'USD' },
  },

  // ---- Events ----
  {
    id: 'invitation', name: 'Invitations', slug: 'invitations',
    category: 'events', icon: 'PartyPopper',
    description: 'Event and party invitations',
    sizes: [
      { id: 'inv-5x7', name: '5 × 7 in', width: 127, height: 177.8, label: '5 × 7 in' },
      { id: 'inv-4x6', name: '4 × 6 in', width: 101.6, height: 152.4, label: '4 × 6 in' },
      { id: 'inv-square', name: 'Square', width: 140, height: 140, label: '140 × 140 mm' },
    ],
    defaultSizeId: 'inv-5x7', bleed: 3, safeMargin: 8,
    orientation: 'portrait', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 24.99, currency: 'USD' },
  },
  {
    id: 'wedding-card', name: 'Wedding Cards', slug: 'wedding-cards',
    category: 'events', icon: 'Heart',
    description: 'Elegant wedding invitations and RSVP cards',
    sizes: [
      { id: 'wc-5x7', name: '5 × 7 in', width: 127, height: 177.8, label: '5 × 7 in' },
      { id: 'wc-a5', name: 'A5', width: 148, height: 210, label: '148 × 210 mm' },
      { id: 'wc-square', name: 'Square', width: 150, height: 150, label: '150 × 150 mm' },
    ],
    defaultSizeId: 'wc-5x7', bleed: 3, safeMargin: 8,
    orientation: 'portrait', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 44.99, currency: 'USD' },
  },
  {
    id: 'greeting-card', name: 'Greeting Cards', slug: 'greeting-cards',
    category: 'events', icon: 'Gift',
    description: 'Birthday, holiday, and thank you cards',
    sizes: [
      { id: 'gc-a6', name: 'A6', width: 105, height: 148, label: '105 × 148 mm' },
      { id: 'gc-5x7', name: '5 × 7 in', width: 127, height: 177.8, label: '5 × 7 in' },
      { id: 'gc-square', name: 'Square', width: 140, height: 140, label: '140 × 140 mm' },
    ],
    defaultSizeId: 'gc-a6', bleed: 3, safeMargin: 8,
    orientation: 'portrait', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 14.99, currency: 'USD' },
  },
  {
    id: 'certificate', name: 'Certificates', slug: 'certificates',
    category: 'events', icon: 'Award',
    description: 'Achievement and recognition certificates',
    sizes: [
      { id: 'cert-a4', name: 'A4 Landscape', width: 297, height: 210, label: '297 × 210 mm' },
      { id: 'cert-letter', name: 'Letter Landscape', width: 279.4, height: 215.9, label: '11 × 8.5 in' },
    ],
    defaultSizeId: 'cert-a4', bleed: 3, safeMargin: 15,
    orientation: 'landscape', supportsFrontBack: false, supportsMultiPage: false,
    maxPages: 1, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 9.99, currency: 'USD' },
  },

  // ---- Stationery ----
  {
    id: 'sticker', name: 'Stickers', slug: 'stickers',
    category: 'stationery', icon: 'Sticker',
    description: 'Custom die-cut and sheet stickers',
    sizes: [
      { id: 'st-2x2', name: '2 × 2 in', width: 50.8, height: 50.8, label: '2 × 2 in' },
      { id: 'st-3x3', name: '3 × 3 in', width: 76.2, height: 76.2, label: '3 × 3 in' },
      { id: 'st-4x4', name: '4 × 4 in', width: 101.6, height: 101.6, label: '4 × 4 in' },
      { id: 'st-circle', name: 'Circle 3 in', width: 76.2, height: 76.2, label: '3 in circle' },
    ],
    defaultSizeId: 'st-3x3', bleed: 2, safeMargin: 3,
    orientation: 'square', supportsFrontBack: false, supportsMultiPage: false,
    maxPages: 1, defaultDPI: 300, customSizeAllowed: true,
    pricing: { basePrice: 6.99, currency: 'USD' },
  },
  {
    id: 'label', name: 'Labels', slug: 'labels',
    category: 'stationery', icon: 'Tag',
    description: 'Product and shipping labels',
    sizes: [
      { id: 'lb-2x3', name: '2 × 3 in', width: 50.8, height: 76.2, label: '2 × 3 in' },
      { id: 'lb-4x6', name: '4 × 6 in', width: 101.6, height: 152.4, label: '4 × 6 in' },
      { id: 'lb-round', name: 'Round 2 in', width: 50.8, height: 50.8, label: '2 in round' },
    ],
    defaultSizeId: 'lb-2x3', bleed: 2, safeMargin: 3,
    orientation: 'both', supportsFrontBack: false, supportsMultiPage: false,
    maxPages: 1, defaultDPI: 300, customSizeAllowed: true,
    pricing: { basePrice: 8.99, currency: 'USD' },
  },
  {
    id: 'bookmark', name: 'Bookmarks', slug: 'bookmarks',
    category: 'stationery', icon: 'Bookmark',
    description: 'Custom printed bookmarks',
    sizes: [
      { id: 'bm-2x6', name: '2 × 6 in', width: 50.8, height: 152.4, label: '2 × 6 in' },
      { id: 'bm-2x7', name: '2 × 7 in', width: 50.8, height: 177.8, label: '2 × 7 in' },
    ],
    defaultSizeId: 'bm-2x6', bleed: 3, safeMargin: 5,
    orientation: 'portrait', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 7.99, currency: 'USD' },
  },
  {
    id: 'gift-card', name: 'Gift Cards', slug: 'gift-cards',
    category: 'stationery', icon: 'Gift',
    description: 'Custom gift and loyalty cards',
    sizes: [
      { id: 'gfc-cr80', name: 'Standard', width: 85.6, height: 54, label: '85.6 × 54 mm' },
    ],
    defaultSizeId: 'gfc-cr80', bleed: 2, safeMargin: 5,
    orientation: 'landscape', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 19.99, currency: 'USD' },
  },
  {
    id: 'notebook', name: 'Notebooks', slug: 'notebooks',
    category: 'stationery', icon: 'BookMarked',
    description: 'Custom cover notebooks and journals',
    sizes: [
      { id: 'nb-a5', name: 'A5', width: 148, height: 210, label: '148 × 210 mm' },
      { id: 'nb-a4', name: 'A4', width: 210, height: 297, label: '210 × 297 mm' },
      { id: 'nb-pocket', name: 'Pocket', width: 90, height: 140, label: '90 × 140 mm' },
    ],
    defaultSizeId: 'nb-a5', bleed: 3, safeMargin: 10,
    orientation: 'portrait', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 14.99, currency: 'USD' },
  },
  {
    id: 'calendar', name: 'Calendars', slug: 'calendars',
    category: 'stationery', icon: 'Calendar',
    description: 'Wall and desk calendars',
    sizes: [
      { id: 'cal-a3', name: 'A3 Wall', width: 297, height: 420, label: '297 × 420 mm' },
      { id: 'cal-a4', name: 'A4 Wall', width: 210, height: 297, label: '210 × 297 mm' },
      { id: 'cal-desk', name: 'Desk', width: 254, height: 114.3, label: '10 × 4.5 in' },
    ],
    defaultSizeId: 'cal-a3', bleed: 3, safeMargin: 10,
    orientation: 'portrait', supportsFrontBack: false, supportsMultiPage: true,
    maxPages: 13, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 29.99, currency: 'USD' },
  },

  // ---- Photo ----
  {
    id: 'canvas-print', name: 'Canvas Prints', slug: 'canvas-prints',
    category: 'photo', icon: 'Frame',
    description: 'Gallery-quality canvas prints',
    sizes: [
      { id: 'cvs-8x10', name: '8 × 10 in', width: 203.2, height: 254, label: '8 × 10 in' },
      { id: 'cvs-11x14', name: '11 × 14 in', width: 279.4, height: 355.6, label: '11 × 14 in' },
      { id: 'cvs-16x20', name: '16 × 20 in', width: 406.4, height: 508, label: '16 × 20 in' },
      { id: 'cvs-24x36', name: '24 × 36 in', width: 609.6, height: 914.4, label: '24 × 36 in' },
    ],
    defaultSizeId: 'cvs-11x14', bleed: 38, safeMargin: 15,
    orientation: 'both', supportsFrontBack: false, supportsMultiPage: false,
    maxPages: 1, defaultDPI: 150, customSizeAllowed: true,
    pricing: { basePrice: 49.99, currency: 'USD' },
  },
  {
    id: 'photo-frame', name: 'Photo Frames', slug: 'photo-frames',
    category: 'photo', icon: 'Image',
    description: 'Custom photo prints for framing',
    sizes: [
      { id: 'pf-4x6', name: '4 × 6 in', width: 101.6, height: 152.4, label: '4 × 6 in' },
      { id: 'pf-5x7', name: '5 × 7 in', width: 127, height: 177.8, label: '5 × 7 in' },
      { id: 'pf-8x10', name: '8 × 10 in', width: 203.2, height: 254, label: '8 × 10 in' },
    ],
    defaultSizeId: 'pf-5x7', bleed: 3, safeMargin: 5,
    orientation: 'both', supportsFrontBack: false, supportsMultiPage: false,
    maxPages: 1, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 12.99, currency: 'USD' },
  },

  // ---- Promotional / Apparel ----
  {
    id: 'tshirt', name: 'T-Shirts', slug: 't-shirts',
    category: 'apparel', icon: 'Shirt',
    description: 'Custom printed t-shirts',
    sizes: [
      { id: 'ts-front', name: 'Front Print', width: 305, height: 406, label: '12 × 16 in' },
      { id: 'ts-back', name: 'Back Print', width: 305, height: 406, label: '12 × 16 in' },
      { id: 'ts-pocket', name: 'Pocket Print', width: 102, height: 102, label: '4 × 4 in' },
    ],
    defaultSizeId: 'ts-front', bleed: 0, safeMargin: 15,
    orientation: 'portrait', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 24.99, currency: 'USD' },
  },
  {
    id: 'mug', name: 'Mugs', slug: 'mugs',
    category: 'promotional', icon: 'Coffee',
    description: 'Custom printed coffee mugs',
    sizes: [
      { id: 'mug-11oz', name: '11 oz Wrap', width: 216, height: 89, label: '8.5 × 3.5 in' },
      { id: 'mug-15oz', name: '15 oz Wrap', width: 241, height: 102, label: '9.5 × 4 in' },
    ],
    defaultSizeId: 'mug-11oz', bleed: 2, safeMargin: 5,
    orientation: 'landscape', supportsFrontBack: false, supportsMultiPage: false,
    maxPages: 1, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 14.99, currency: 'USD' },
  },
  {
    id: 'cap', name: 'Caps', slug: 'caps',
    category: 'apparel', icon: 'HardHat',
    description: 'Custom embroidered and printed caps',
    sizes: [
      { id: 'cap-front', name: 'Front Panel', width: 127, height: 76.2, label: '5 × 3 in' },
    ],
    defaultSizeId: 'cap-front', bleed: 0, safeMargin: 5,
    orientation: 'landscape', supportsFrontBack: false, supportsMultiPage: false,
    maxPages: 1, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 19.99, currency: 'USD' },
  },
  {
    id: 'tote-bag', name: 'Tote Bags', slug: 'tote-bags',
    category: 'promotional', icon: 'ShoppingBag',
    description: 'Custom printed tote bags',
    sizes: [
      { id: 'tb-standard', name: 'Standard', width: 355.6, height: 406.4, label: '14 × 16 in' },
    ],
    defaultSizeId: 'tb-standard', bleed: 0, safeMargin: 15,
    orientation: 'portrait', supportsFrontBack: true, supportsMultiPage: false,
    maxPages: 2, defaultDPI: 300, customSizeAllowed: false,
    pricing: { basePrice: 12.99, currency: 'USD' },
  },

  // ---- Packaging ----
  {
    id: 'packaging-box', name: 'Packaging Boxes', slug: 'packaging-boxes',
    category: 'packaging', icon: 'Package',
    description: 'Custom packaging and mailer boxes',
    sizes: [
      { id: 'pkg-small', name: 'Small', width: 200, height: 150, label: '200 × 150 mm' },
      { id: 'pkg-medium', name: 'Medium', width: 300, height: 200, label: '300 × 200 mm' },
      { id: 'pkg-large', name: 'Large', width: 400, height: 300, label: '400 × 300 mm' },
    ],
    defaultSizeId: 'pkg-medium', bleed: 3, safeMargin: 10,
    orientation: 'landscape', supportsFrontBack: true, supportsMultiPage: true,
    maxPages: 6, defaultDPI: 300, customSizeAllowed: true,
    pricing: { basePrice: 99.99, currency: 'USD' },
  },

  // ---- Custom ----
  {
    id: 'custom', name: 'Custom Size', slug: 'custom-size',
    category: 'stationery', icon: 'Maximize',
    description: 'Create a design with custom dimensions',
    sizes: [
      { id: 'cst-a4', name: 'A4', width: 210, height: 297, label: '210 × 297 mm' },
      { id: 'cst-letter', name: 'US Letter', width: 215.9, height: 279.4, label: '8.5 × 11 in' },
      { id: 'cst-square', name: 'Square', width: 200, height: 200, label: '200 × 200 mm' },
    ],
    defaultSizeId: 'cst-a4', bleed: 3, safeMargin: 10,
    orientation: 'both', supportsFrontBack: true, supportsMultiPage: true,
    maxPages: 100, defaultDPI: 300, customSizeAllowed: true,
    pricing: { basePrice: 0, currency: 'USD' },
  },
];

export function getProductConfig(id: string): ProductConfig | undefined {
  return PRODUCT_CONFIGS.find(p => p.id === id);
}

export function getProductsByCategory(category: string): ProductConfig[] {
  return PRODUCT_CONFIGS.filter(p => p.category === category);
}

export function mmToPixels(mm: number, dpi: number = 300): number {
  return Math.round((mm / 25.4) * dpi);
}

export function pixelsToMm(px: number, dpi: number = 300): number {
  return (px * 25.4) / dpi;
}
