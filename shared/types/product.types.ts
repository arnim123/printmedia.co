// ============================================================
// PrintCraft Studio — Product Configuration Types
// ============================================================

export type ProductCategory =
  | 'business' | 'marketing' | 'events' | 'packaging'
  | 'apparel' | 'promotional' | 'stationery' | 'photo';

export type Orientation = 'portrait' | 'landscape' | 'both' | 'square';

export interface ProductSize {
  id: string;
  name: string;
  width: number;  // in mm
  height: number; // in mm
  label: string;  // e.g. "3.5 × 2 in"
}

export interface ProductConfig {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  icon: string;
  description: string;
  sizes: ProductSize[];
  defaultSizeId: string;
  bleed: number;      // mm
  safeMargin: number;  // mm
  orientation: Orientation;
  supportsFrontBack: boolean;
  supportsMultiPage: boolean;
  maxPages: number;
  defaultDPI: number;
  customSizeAllowed: boolean;
  pricing?: {
    basePrice: number;
    currency: string;
  };
}

export interface OrderItem {
  id: string;
  projectId: string;
  productId: string;
  sizeId: string;
  quantity: number;
  options: Record<string, string>;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  status: 'draft' | 'pending' | 'processing' | 'completed' | 'cancelled';
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
}
