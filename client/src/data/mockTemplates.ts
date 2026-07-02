// ============================================================
// PrintCraft Platform — Mock Templates Data
// ============================================================

export interface StorefrontTemplate {
  id: string;
  name: string;
  productType: string;
  category: string;
  style: string;
  industry: string;
  colors: string[];
  thumbnail: string;
  premium: boolean;
  uses: number;
}

export const TEMPLATE_STYLES = ['Minimalist', 'Modern', 'Vintage', 'Corporate', 'Creative', 'Elegant'];
export const TEMPLATE_INDUSTRIES = ['Technology', 'Food & Beverage', 'Real Estate', 'Healthcare', 'Retail', 'Education', 'Entertainment'];

export const TEMPLATES: StorefrontTemplate[] = [
  { id: 't1', name: 'Minimalist Corporate', productType: 'business-cards', category: 'Business Cards', style: 'Minimalist', industry: 'Corporate', colors: ['#1E293B', '#F8FAFC'], premium: false, thumbnail: '', uses: 1240 },
  { id: 't2', name: 'Creative Studio', productType: 'business-cards', category: 'Business Cards', style: 'Creative', industry: 'Technology', colors: ['#EC4899', '#8B5CF6'], premium: true, thumbnail: '', uses: 856 },
  { id: 't3', name: 'Tech Startup', productType: 'business-cards', category: 'Business Cards', style: 'Modern', industry: 'Technology', colors: ['#3B82F6', '#10B981'], premium: false, thumbnail: '', uses: 2100 },
  { id: 't4', name: 'Elegant Restaurant', productType: 'flyers', category: 'Flyers', style: 'Elegant', industry: 'Food & Beverage', colors: ['#B45309', '#FEF3C7'], premium: true, thumbnail: '', uses: 432 },
  { id: 't5', name: 'Summer Festival', productType: 'flyers', category: 'Flyers', style: 'Creative', industry: 'Entertainment', colors: ['#F59E0B', '#EF4444'], premium: false, thumbnail: '', uses: 3290 },
  { id: 't6', name: 'Real Estate Modern', productType: 'brochures', category: 'Brochures', style: 'Modern', industry: 'Real Estate', colors: ['#1F2937', '#D1D5DB'], premium: true, thumbnail: '', uses: 110 },
  { id: 't7', name: 'Tech Conference', productType: 'brochures', category: 'Brochures', style: 'Corporate', industry: 'Technology', colors: ['#4F46E5', '#6366F1'], premium: false, thumbnail: '', uses: 890 },
  { id: 't8', name: 'Vintage Shop', productType: 'stickers', category: 'Stickers', style: 'Vintage', industry: 'Retail', colors: ['#D97706', '#FCD34D'], premium: false, thumbnail: '', uses: 5400 },
  { id: 't9', name: 'Modern Fitness', productType: 'stickers', category: 'Stickers', style: 'Modern', industry: 'Healthcare', colors: ['#10B981', '#047857'], premium: true, thumbnail: '', uses: 1200 },
  { id: 't10', name: 'Corporate Event', productType: 'banners', category: 'Banners', style: 'Corporate', industry: 'Corporate', colors: ['#2563EB', '#1D4ED8'], premium: true, thumbnail: '', uses: 340 },
];

export function searchTemplates(query?: string, options?: { productType?: string, style?: string, industry?: string }) {
  return TEMPLATES.filter(t => {
    const matchQuery = !query || t.name.toLowerCase().includes(query.toLowerCase());
    const matchProduct = !options?.productType || options.productType === 'all' || t.productType === options.productType;
    const matchStyle = !options?.style || t.style === options.style;
    const matchIndustry = !options?.industry || t.industry === options.industry;
    return matchQuery && matchProduct && matchStyle && matchIndustry;
  });
}

// For the Admin template page (alias and minor shape change)
export interface MockTemplate {
  id: string;
  name: string;
  category: string;
  industry: string;
  colors: string[];
  premium: boolean;
}

export const MOCK_TEMPLATES: MockTemplate[] = TEMPLATES.map(t => ({
  id: t.id,
  name: t.name,
  category: t.category,
  industry: t.industry,
  colors: t.colors,
  premium: t.premium
}));
