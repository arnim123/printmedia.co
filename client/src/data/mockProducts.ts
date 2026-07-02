// ============================================================
// PrintCraft Platform — Mock Product Data (Storefront)
// Extended product catalog with images, reviews, and pricing tiers
// ============================================================

export interface StorefrontProduct {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  description: string;
  longDescription: string;
  icon: string;
  basePrice: number;
  rating: number;
  reviewCount: number;
  image: string;
  features: string[];
  turnaround: string;
  minQuantity: number;
  paperOptions: PaperOption[];
  finishOptions: FinishOption[];
  sizeOptions: SizeOption[];
  pricingTiers: PricingTier[];
  popular?: boolean;
  badge?: string;
}

export interface PaperOption {
  id: string;
  name: string;
  gsmOptions: number[];
  priceModifier: number;
}

export interface FinishOption {
  id: string;
  name: string;
  description: string;
  priceModifier: number;
}

export interface SizeOption {
  id: string;
  name: string;
  dimensions: string;
  priceModifier: number;
}

export interface PricingTier {
  minQty: number;
  maxQty: number;
  pricePerUnit: number;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  productCount: number;
  image: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { id: 'business', name: 'Business & Corporate', slug: 'business', icon: 'Briefcase', description: 'Professional printing for your business needs', productCount: 4, image: '' },
  { id: 'marketing', name: 'Marketing Materials', slug: 'marketing', icon: 'Megaphone', description: 'Eye-catching promotional materials', productCount: 6, image: '' },
  { id: 'events', name: 'Events & Celebrations', slug: 'events', icon: 'PartyPopper', description: 'Beautiful cards and invitations', productCount: 4, image: '' },
  { id: 'stationery', name: 'Stationery & Labels', slug: 'stationery', icon: 'PenTool', description: 'Custom stickers, labels, and more', productCount: 6, image: '' },
  { id: 'photo', name: 'Photo Products', slug: 'photo', icon: 'Camera', description: 'Gallery-quality prints and frames', productCount: 2, image: '' },
  { id: 'apparel', name: 'Apparel & Wearables', slug: 'apparel', icon: 'Shirt', description: 'Custom printed clothing', productCount: 2, image: '' },
  { id: 'promotional', name: 'Promotional Items', slug: 'promotional', icon: 'Gift', description: 'Branded merchandise and giveaways', productCount: 2, image: '' },
  { id: 'packaging', name: 'Packaging', slug: 'packaging', icon: 'Package', description: 'Custom boxes and packaging', productCount: 1, image: '' },
];

const defaultPaperOptions: PaperOption[] = [
  { id: 'matte', name: 'Matte', gsmOptions: [170, 250, 300, 350], priceModifier: 0 },
  { id: 'glossy', name: 'Glossy', gsmOptions: [170, 250, 300, 350], priceModifier: 0.05 },
  { id: 'satin', name: 'Satin', gsmOptions: [250, 300, 350], priceModifier: 0.08 },
  { id: 'uncoated', name: 'Uncoated', gsmOptions: [170, 250, 300], priceModifier: -0.02 },
  { id: 'recycled', name: 'Recycled', gsmOptions: [170, 250, 300], priceModifier: 0.03 },
  { id: 'premium-cotton', name: 'Premium Cotton', gsmOptions: [300, 350, 400], priceModifier: 0.25 },
];

const defaultFinishOptions: FinishOption[] = [
  { id: 'none', name: 'No Finish', description: 'Standard unfinished', priceModifier: 0 },
  { id: 'uv-spot', name: 'UV Spot Coating', description: 'Glossy highlight on selected areas', priceModifier: 0.15 },
  { id: 'embossing', name: 'Embossing', description: 'Raised texture effect', priceModifier: 0.25 },
  { id: 'foil-gold', name: 'Gold Foil Stamping', description: 'Metallic gold accents', priceModifier: 0.35 },
  { id: 'foil-silver', name: 'Silver Foil Stamping', description: 'Metallic silver accents', priceModifier: 0.30 },
  { id: 'soft-touch', name: 'Soft Touch', description: 'Velvety matte feel', priceModifier: 0.12 },
];

const defaultLaminationOptions: FinishOption[] = [
  { id: 'no-lam', name: 'No Lamination', description: 'None', priceModifier: 0 },
  { id: 'matte-lam', name: 'Matte Lamination', description: 'Smooth matte protection', priceModifier: 0.08 },
  { id: 'gloss-lam', name: 'Gloss Lamination', description: 'Shiny protective coating', priceModifier: 0.08 },
  { id: 'silk-lam', name: 'Silk Lamination', description: 'Premium silk-like feel', priceModifier: 0.12 },
];

export { defaultPaperOptions, defaultFinishOptions, defaultLaminationOptions };

export const STOREFRONT_PRODUCTS: StorefrontProduct[] = [
  {
    id: 'business-card', name: 'Business Cards', slug: 'business-cards', category: 'Business & Corporate', categorySlug: 'business',
    description: 'Make a lasting first impression with premium business cards.',
    longDescription: 'Our business cards are printed on the finest cardstock with sharp, vibrant colors. Choose from a variety of paper types, finishes, and special effects to create a card that truly represents your brand. Each card is precision-cut with clean edges for a professional look.',
    icon: 'CreditCard', basePrice: 19.99, rating: 4.8, reviewCount: 2847, image: '',
    features: ['Full color printing', 'Double-sided available', 'Premium cardstock options', 'Multiple finish choices', 'Fast turnaround', 'Free design templates'],
    turnaround: '3-5 business days', minQuantity: 50, popular: true, badge: 'Best Seller',
    paperOptions: defaultPaperOptions, finishOptions: defaultFinishOptions,
    sizeOptions: [
      { id: 'bc-standard', name: 'Standard (3.5 × 2 in)', dimensions: '88.9 × 50.8 mm', priceModifier: 0 },
      { id: 'bc-eu', name: 'European (85 × 55 mm)', dimensions: '85 × 55 mm', priceModifier: 0 },
      { id: 'bc-square', name: 'Square (65 × 65 mm)', dimensions: '65 × 65 mm', priceModifier: 0.10 },
      { id: 'bc-mini', name: 'Mini (70 × 28 mm)', dimensions: '70 × 28 mm', priceModifier: -0.05 },
    ],
    pricingTiers: [
      { minQty: 50, maxQty: 99, pricePerUnit: 0.40 },
      { minQty: 100, maxQty: 249, pricePerUnit: 0.30 },
      { minQty: 250, maxQty: 499, pricePerUnit: 0.22 },
      { minQty: 500, maxQty: 999, pricePerUnit: 0.16 },
      { minQty: 1000, maxQty: 5000, pricePerUnit: 0.10 },
    ],
  },
  {
    id: 'flyer', name: 'Flyers', slug: 'flyers', category: 'Marketing Materials', categorySlug: 'marketing',
    description: 'Promote your events and offers with vibrant, high-quality flyers.',
    longDescription: 'Our flyers are printed in stunning full color on premium paper. Perfect for promoting events, sales, services, or anything else. Available in multiple sizes from DL to A4, with options for single or double-sided printing.',
    icon: 'Newspaper', basePrice: 14.99, rating: 4.7, reviewCount: 1923, image: '', popular: true, badge: 'Popular',
    features: ['Full bleed printing', 'Multiple sizes', 'Single or double-sided', 'Eco-friendly options', 'Bulk discounts'],
    turnaround: '2-4 business days', minQuantity: 25,
    paperOptions: defaultPaperOptions, finishOptions: defaultFinishOptions,
    sizeOptions: [
      { id: 'fl-a4', name: 'A4 (210 × 297 mm)', dimensions: '210 × 297 mm', priceModifier: 0 },
      { id: 'fl-a5', name: 'A5 (148 × 210 mm)', dimensions: '148 × 210 mm', priceModifier: -0.20 },
      { id: 'fl-dl', name: 'DL (99 × 210 mm)', dimensions: '99 × 210 mm', priceModifier: -0.30 },
      { id: 'fl-letter', name: 'US Letter (8.5 × 11 in)', dimensions: '215.9 × 279.4 mm', priceModifier: 0 },
    ],
    pricingTiers: [
      { minQty: 25, maxQty: 99, pricePerUnit: 0.60 },
      { minQty: 100, maxQty: 249, pricePerUnit: 0.40 },
      { minQty: 250, maxQty: 499, pricePerUnit: 0.25 },
      { minQty: 500, maxQty: 999, pricePerUnit: 0.15 },
      { minQty: 1000, maxQty: 10000, pricePerUnit: 0.08 },
    ],
  },
  {
    id: 'brochure', name: 'Brochures', slug: 'brochures', category: 'Marketing Materials', categorySlug: 'marketing',
    description: 'Tell your brand story with professional folded brochures.',
    longDescription: 'Create beautiful tri-fold or bi-fold brochures that showcase your products, services, or organization. Printed on premium paper with rich, accurate colors.',
    icon: 'BookOpen', basePrice: 49.99, rating: 4.6, reviewCount: 856, image: '',
    features: ['Tri-fold & bi-fold options', 'Full color both sides', 'Heavy paper stock', 'Professional scoring'],
    turnaround: '4-6 business days', minQuantity: 25,
    paperOptions: defaultPaperOptions, finishOptions: defaultFinishOptions,
    sizeOptions: [
      { id: 'br-a4', name: 'A4 Tri-fold', dimensions: '297 × 210 mm', priceModifier: 0 },
      { id: 'br-letter', name: 'Letter Tri-fold', dimensions: '279.4 × 215.9 mm', priceModifier: 0 },
      { id: 'br-a4-bi', name: 'A4 Bi-fold', dimensions: '420 × 297 mm', priceModifier: 0.15 },
    ],
    pricingTiers: [
      { minQty: 25, maxQty: 99, pricePerUnit: 2.00 },
      { minQty: 100, maxQty: 249, pricePerUnit: 1.50 },
      { minQty: 250, maxQty: 499, pricePerUnit: 1.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 0.75 },
      { minQty: 1000, maxQty: 5000, pricePerUnit: 0.50 },
    ],
  },
  {
    id: 'postcard', name: 'Postcards', slug: 'postcards', category: 'Marketing Materials', categorySlug: 'marketing',
    description: 'Send your message with beautifully printed postcards.',
    longDescription: 'Our postcards are perfect for direct mail campaigns, event announcements, or personal correspondence. Printed on thick cardstock with vivid colors.',
    icon: 'Image', basePrice: 12.99, rating: 4.7, reviewCount: 1342, image: '', popular: true,
    features: ['Thick premium cardstock', 'Full color both sides', 'Mailing-ready options', 'Multiple sizes'],
    turnaround: '3-5 business days', minQuantity: 25,
    paperOptions: defaultPaperOptions, finishOptions: defaultFinishOptions,
    sizeOptions: [
      { id: 'pc-4x6', name: '4 × 6 in', dimensions: '152.4 × 101.6 mm', priceModifier: 0 },
      { id: 'pc-5x7', name: '5 × 7 in', dimensions: '177.8 × 127 mm', priceModifier: 0.10 },
      { id: 'pc-a6', name: 'A6', dimensions: '148 × 105 mm', priceModifier: 0 },
    ],
    pricingTiers: [
      { minQty: 25, maxQty: 99, pricePerUnit: 0.52 },
      { minQty: 100, maxQty: 249, pricePerUnit: 0.35 },
      { minQty: 250, maxQty: 499, pricePerUnit: 0.22 },
      { minQty: 500, maxQty: 999, pricePerUnit: 0.14 },
      { minQty: 1000, maxQty: 5000, pricePerUnit: 0.08 },
    ],
  },
  {
    id: 'letterhead', name: 'Letterheads', slug: 'letterheads', category: 'Business & Corporate', categorySlug: 'business',
    description: 'Professional letterheads that elevate your correspondence.',
    longDescription: 'Create branded letterheads that make every piece of correspondence look professional. Printed on premium uncoated paper for easy writing.',
    icon: 'FileText', basePrice: 29.99, rating: 4.5, reviewCount: 673, image: '',
    features: ['Premium uncoated paper', 'Easy to write on', 'Matching envelope options', 'Crisp text rendering'],
    turnaround: '3-5 business days', minQuantity: 50,
    paperOptions: defaultPaperOptions, finishOptions: defaultFinishOptions,
    sizeOptions: [
      { id: 'lh-a4', name: 'A4 (210 × 297 mm)', dimensions: '210 × 297 mm', priceModifier: 0 },
      { id: 'lh-letter', name: 'US Letter (8.5 × 11 in)', dimensions: '215.9 × 279.4 mm', priceModifier: 0 },
    ],
    pricingTiers: [
      { minQty: 50, maxQty: 99, pricePerUnit: 0.60 },
      { minQty: 100, maxQty: 249, pricePerUnit: 0.45 },
      { minQty: 250, maxQty: 499, pricePerUnit: 0.30 },
      { minQty: 500, maxQty: 1000, pricePerUnit: 0.20 },
    ],
  },
  {
    id: 'invitation', name: 'Invitations', slug: 'invitations', category: 'Events & Celebrations', categorySlug: 'events',
    description: 'Set the tone for your special event with custom invitations.',
    longDescription: 'From weddings to birthdays, our invitations are printed on premium cardstock with stunning detail. Add foil stamping or embossing for an extra special touch.',
    icon: 'PartyPopper', basePrice: 24.99, rating: 4.9, reviewCount: 1567, image: '', badge: 'Top Rated',
    features: ['Premium cardstock', 'Foil stamping options', 'Envelope included', 'Custom sizing'],
    turnaround: '5-7 business days', minQuantity: 25,
    paperOptions: defaultPaperOptions, finishOptions: defaultFinishOptions,
    sizeOptions: [
      { id: 'inv-5x7', name: '5 × 7 in', dimensions: '127 × 177.8 mm', priceModifier: 0 },
      { id: 'inv-4x6', name: '4 × 6 in', dimensions: '101.6 × 152.4 mm', priceModifier: -0.10 },
      { id: 'inv-square', name: 'Square (140 × 140 mm)', dimensions: '140 × 140 mm', priceModifier: 0.05 },
    ],
    pricingTiers: [
      { minQty: 25, maxQty: 49, pricePerUnit: 1.00 },
      { minQty: 50, maxQty: 99, pricePerUnit: 0.80 },
      { minQty: 100, maxQty: 249, pricePerUnit: 0.60 },
      { minQty: 250, maxQty: 500, pricePerUnit: 0.45 },
    ],
  },
  {
    id: 'sticker', name: 'Stickers', slug: 'stickers', category: 'Stationery & Labels', categorySlug: 'stationery',
    description: 'Custom die-cut stickers for branding and fun.',
    longDescription: 'Create custom stickers in any shape or size. Perfect for product labeling, packaging, laptop stickers, or giveaways. Waterproof and durable vinyl options available.',
    icon: 'Sticker', basePrice: 6.99, rating: 4.8, reviewCount: 3241, image: '', popular: true, badge: 'Best Seller',
    features: ['Die-cut options', 'Waterproof vinyl', 'Indoor/outdoor use', 'Custom shapes', 'Kiss-cut sheets'],
    turnaround: '3-5 business days', minQuantity: 50,
    paperOptions: [
      { id: 'vinyl-glossy', name: 'Glossy Vinyl', gsmOptions: [80], priceModifier: 0 },
      { id: 'vinyl-matte', name: 'Matte Vinyl', gsmOptions: [80], priceModifier: 0.05 },
      { id: 'paper', name: 'Paper', gsmOptions: [80], priceModifier: -0.10 },
      { id: 'clear', name: 'Clear Vinyl', gsmOptions: [80], priceModifier: 0.15 },
      { id: 'holographic', name: 'Holographic', gsmOptions: [80], priceModifier: 0.40 },
    ],
    finishOptions: [
      { id: 'none', name: 'Standard', description: 'Standard finish', priceModifier: 0 },
      { id: 'uv-coat', name: 'UV Coating', description: 'Extra durability', priceModifier: 0.10 },
    ],
    sizeOptions: [
      { id: 'st-2x2', name: '2 × 2 in', dimensions: '50.8 × 50.8 mm', priceModifier: 0 },
      { id: 'st-3x3', name: '3 × 3 in', dimensions: '76.2 × 76.2 mm', priceModifier: 0.15 },
      { id: 'st-4x4', name: '4 × 4 in', dimensions: '101.6 × 101.6 mm', priceModifier: 0.35 },
    ],
    pricingTiers: [
      { minQty: 50, maxQty: 99, pricePerUnit: 0.14 },
      { minQty: 100, maxQty: 249, pricePerUnit: 0.10 },
      { minQty: 250, maxQty: 499, pricePerUnit: 0.07 },
      { minQty: 500, maxQty: 1000, pricePerUnit: 0.04 },
    ],
  },
  {
    id: 'banner', name: 'Roll-up Banners', slug: 'banners', category: 'Marketing Materials', categorySlug: 'marketing',
    description: 'Stand out at events with professional roll-up banners.',
    longDescription: 'High-impact roll-up banners for trade shows, conferences, and retail displays. Printed on durable, wrinkle-resistant material with a sturdy retractable stand included.',
    icon: 'Flag', basePrice: 79.99, rating: 4.6, reviewCount: 423, image: '',
    features: ['Retractable stand included', 'Wrinkle-resistant', 'Carrying case', 'Easy setup', 'Durable materials'],
    turnaround: '5-7 business days', minQuantity: 1,
    paperOptions: [
      { id: 'economy', name: 'Economy PVC', gsmOptions: [440], priceModifier: 0 },
      { id: 'premium', name: 'Premium PVC', gsmOptions: [510], priceModifier: 0.15 },
      { id: 'fabric', name: 'Fabric', gsmOptions: [260], priceModifier: 0.30 },
    ],
    finishOptions: [
      { id: 'none', name: 'Standard', description: 'Standard finish', priceModifier: 0 },
    ],
    sizeOptions: [
      { id: 'bn-85x200', name: '85 × 200 cm', dimensions: '850 × 2000 mm', priceModifier: 0 },
      { id: 'bn-33x78', name: '33 × 78 in', dimensions: '838.2 × 1981.2 mm', priceModifier: 0 },
      { id: 'bn-24x63', name: '24 × 63 in', dimensions: '609.6 × 1600.2 mm', priceModifier: -0.15 },
    ],
    pricingTiers: [
      { minQty: 1, maxQty: 4, pricePerUnit: 79.99 },
      { minQty: 5, maxQty: 9, pricePerUnit: 69.99 },
      { minQty: 10, maxQty: 25, pricePerUnit: 59.99 },
    ],
  },
  {
    id: 'tshirt', name: 'T-Shirts', slug: 't-shirts', category: 'Apparel & Wearables', categorySlug: 'apparel',
    description: 'Custom printed t-shirts for teams, events, and brands.',
    longDescription: 'High-quality custom t-shirts with vibrant, long-lasting prints. Available in a wide range of colors and sizes. Perfect for teams, events, merchandise, or personal expression.',
    icon: 'Shirt', basePrice: 24.99, rating: 4.7, reviewCount: 2134, image: '', popular: true,
    features: ['100% cotton options', 'DTG printing', 'Full color designs', 'Sizes XS to 5XL', 'Bulk discounts'],
    turnaround: '5-7 business days', minQuantity: 10,
    paperOptions: [
      { id: 'cotton', name: '100% Cotton', gsmOptions: [180], priceModifier: 0 },
      { id: 'poly-blend', name: 'Poly-Cotton Blend', gsmOptions: [160], priceModifier: -0.05 },
      { id: 'tri-blend', name: 'Tri-Blend', gsmOptions: [150], priceModifier: 0.15 },
      { id: 'organic', name: 'Organic Cotton', gsmOptions: [180], priceModifier: 0.20 },
    ],
    finishOptions: [
      { id: 'dtg', name: 'DTG Print', description: 'Direct-to-garment', priceModifier: 0 },
      { id: 'screen', name: 'Screen Print', description: 'Best for bulk', priceModifier: -0.10 },
    ],
    sizeOptions: [
      { id: 'ts-front', name: 'Front Print (12 × 16 in)', dimensions: '305 × 406 mm', priceModifier: 0 },
      { id: 'ts-back', name: 'Back Print (12 × 16 in)', dimensions: '305 × 406 mm', priceModifier: 0 },
      { id: 'ts-pocket', name: 'Pocket Print (4 × 4 in)', dimensions: '102 × 102 mm', priceModifier: -0.30 },
    ],
    pricingTiers: [
      { minQty: 10, maxQty: 24, pricePerUnit: 24.99 },
      { minQty: 25, maxQty: 49, pricePerUnit: 19.99 },
      { minQty: 50, maxQty: 99, pricePerUnit: 16.99 },
      { minQty: 100, maxQty: 500, pricePerUnit: 12.99 },
    ],
  },
  {
    id: 'mug', name: 'Custom Mugs', slug: 'mugs', category: 'Promotional Items', categorySlug: 'promotional',
    description: 'Start every morning with a custom printed mug.',
    longDescription: 'High-quality ceramic mugs with vibrant, dishwasher-safe prints. Perfect for corporate gifts, promotions, or personal use.',
    icon: 'Coffee', basePrice: 14.99, rating: 4.6, reviewCount: 987, image: '',
    features: ['Dishwasher safe', 'Microwave safe', '11oz or 15oz', 'Full wrap printing', 'Gift box available'],
    turnaround: '5-7 business days', minQuantity: 1,
    paperOptions: [
      { id: 'ceramic-white', name: 'White Ceramic', gsmOptions: [0], priceModifier: 0 },
      { id: 'ceramic-black', name: 'Black Ceramic', gsmOptions: [0], priceModifier: 0.10 },
      { id: 'ceramic-colored', name: 'Color Accent', gsmOptions: [0], priceModifier: 0.15 },
    ],
    finishOptions: [
      { id: 'glossy', name: 'Glossy', description: 'Shiny finish', priceModifier: 0 },
      { id: 'matte', name: 'Matte', description: 'Matte finish', priceModifier: 0.05 },
    ],
    sizeOptions: [
      { id: 'mug-11oz', name: '11 oz Standard', dimensions: '216 × 89 mm wrap', priceModifier: 0 },
      { id: 'mug-15oz', name: '15 oz Large', dimensions: '241 × 102 mm wrap', priceModifier: 0.15 },
    ],
    pricingTiers: [
      { minQty: 1, maxQty: 9, pricePerUnit: 14.99 },
      { minQty: 10, maxQty: 24, pricePerUnit: 12.99 },
      { minQty: 25, maxQty: 49, pricePerUnit: 10.99 },
      { minQty: 50, maxQty: 100, pricePerUnit: 8.99 },
    ],
  },
  {
    id: 'envelope', name: 'Envelopes', slug: 'envelopes', category: 'Business & Corporate', categorySlug: 'business',
    description: 'Custom printed envelopes for professional mailings.',
    longDescription: 'Complete your brand identity with custom envelopes that match your letterheads and business cards. Available in multiple sizes with full-color printing.',
    icon: 'Mail', basePrice: 39.99, rating: 4.4, reviewCount: 342, image: '',
    features: ['Full color printing', 'Multiple sizes', 'Self-seal options', 'Window options'],
    turnaround: '5-7 business days', minQuantity: 50,
    paperOptions: defaultPaperOptions.slice(0, 3), finishOptions: defaultFinishOptions.slice(0, 2),
    sizeOptions: [
      { id: 'env-dl', name: 'DL (220 × 110 mm)', dimensions: '220 × 110 mm', priceModifier: 0 },
      { id: 'env-c5', name: 'C5 (229 × 162 mm)', dimensions: '229 × 162 mm', priceModifier: 0.10 },
      { id: 'env-10', name: '#10 (9.5 × 4.125 in)', dimensions: '241.3 × 104.8 mm', priceModifier: 0 },
    ],
    pricingTiers: [
      { minQty: 50, maxQty: 99, pricePerUnit: 0.80 },
      { minQty: 100, maxQty: 249, pricePerUnit: 0.55 },
      { minQty: 250, maxQty: 500, pricePerUnit: 0.35 },
    ],
  },
  {
    id: 'label', name: 'Labels', slug: 'labels', category: 'Stationery & Labels', categorySlug: 'stationery',
    description: 'Custom product and shipping labels for your brand.',
    longDescription: 'Professional labels for products, packaging, and shipping. Available in various sizes, shapes, and materials including waterproof options.',
    icon: 'Tag', basePrice: 8.99, rating: 4.7, reviewCount: 1523, image: '',
    features: ['Custom shapes', 'Waterproof options', 'Easy-peel adhesive', 'Roll or sheet format'],
    turnaround: '3-5 business days', minQuantity: 50,
    paperOptions: [
      { id: 'paper-white', name: 'White Paper', gsmOptions: [80], priceModifier: 0 },
      { id: 'vinyl-white', name: 'White Vinyl', gsmOptions: [80], priceModifier: 0.15 },
      { id: 'kraft', name: 'Kraft', gsmOptions: [80], priceModifier: 0.08 },
      { id: 'clear', name: 'Clear', gsmOptions: [80], priceModifier: 0.20 },
    ],
    finishOptions: defaultFinishOptions.slice(0, 2),
    sizeOptions: [
      { id: 'lb-2x3', name: '2 × 3 in', dimensions: '50.8 × 76.2 mm', priceModifier: 0 },
      { id: 'lb-4x6', name: '4 × 6 in', dimensions: '101.6 × 152.4 mm', priceModifier: 0.20 },
      { id: 'lb-round', name: 'Round 2 in', dimensions: '50.8 mm diameter', priceModifier: 0.05 },
    ],
    pricingTiers: [
      { minQty: 50, maxQty: 99, pricePerUnit: 0.18 },
      { minQty: 100, maxQty: 249, pricePerUnit: 0.12 },
      { minQty: 250, maxQty: 499, pricePerUnit: 0.08 },
      { minQty: 500, maxQty: 1000, pricePerUnit: 0.05 },
    ],
  },
];

export function getStorefrontProduct(slug: string): StorefrontProduct | undefined {
  return STOREFRONT_PRODUCTS.find(p => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): StorefrontProduct[] {
  return STOREFRONT_PRODUCTS.filter(p => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(): StorefrontProduct[] {
  return STOREFRONT_PRODUCTS.filter(p => p.popular);
}
