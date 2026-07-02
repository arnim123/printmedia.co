// ============================================================
// PrintCraft Studio — Additional Models
// Asset, Product, Category, Font, Order, Upload
// ============================================================

import mongoose, { Schema, Document } from 'mongoose';

// ---------- Asset ----------
export interface IAsset extends Document {
  name: string;
  type: 'icon' | 'illustration' | 'frame' | 'pattern' | 'texture' | 'clipart' | 'photo';
  category: string;
  tags: string[];
  url: string;
  thumbnail: string;
  isPremium: boolean;
}

const assetSchema = new Schema<IAsset>({
  name: { type: String, required: true },
  type: { type: String, required: true, index: true },
  category: { type: String, required: true, index: true },
  tags: { type: [String], default: [] },
  url: { type: String, required: true },
  thumbnail: { type: String, required: true },
  isPremium: { type: Boolean, default: false },
}, { timestamps: true });

assetSchema.index({ name: 'text', tags: 'text' });

export const Asset = mongoose.model<IAsset>('Asset', assetSchema);

// ---------- Product ----------
export interface IProduct extends Document {
  name: string;
  slug: string;
  category: string;
  description: string;
  sizes: Array<{ id: string; name: string; width: number; height: number; label: string }>;
  defaultSizeId: string;
  bleed: number;
  safeMargin: number;
  orientation: string;
  supportsFrontBack: boolean;
  supportsMultiPage: boolean;
  maxPages: number;
  defaultDPI: number;
  customSizeAllowed: boolean;
  isActive: boolean;
  pricing: { basePrice: number; currency: string };
  mockupImage?: string;
}

const productSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  description: String,
  sizes: [{ id: String, name: String, width: Number, height: Number, label: String }],
  defaultSizeId: String,
  bleed: { type: Number, default: 3 },
  safeMargin: { type: Number, default: 5 },
  orientation: { type: String, default: 'both' },
  supportsFrontBack: { type: Boolean, default: false },
  supportsMultiPage: { type: Boolean, default: false },
  maxPages: { type: Number, default: 1 },
  defaultDPI: { type: Number, default: 300 },
  customSizeAllowed: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  pricing: { basePrice: { type: Number, default: 0 }, currency: { type: String, default: 'USD' } },
  mockupImage: String,
}, { timestamps: true });

export const Product = mongoose.model<IProduct>('Product', productSchema);

// ---------- Category ----------
export interface ICategory extends Document {
  name: string;
  slug: string;
  description: string;
  icon: string;
  order: number;
  isActive: boolean;
}

const categorySchema = new Schema<ICategory>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: String,
  icon: String,
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Category = mongoose.model<ICategory>('Category', categorySchema);

// ---------- Font ----------
export interface IFont extends Document {
  name: string;
  family: string;
  url: string;
  variants: string[];
  category: 'sans-serif' | 'serif' | 'display' | 'handwriting' | 'monospace';
  isCustom: boolean;
  uploadedBy?: mongoose.Types.ObjectId;
}

const fontSchema = new Schema<IFont>({
  name: { type: String, required: true },
  family: { type: String, required: true },
  url: String,
  variants: { type: [String], default: ['400'] },
  category: { type: String, default: 'sans-serif' },
  isCustom: { type: Boolean, default: false },
  uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

export const Font = mongoose.model<IFont>('Font', fontSchema);

// ---------- Order ----------
export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;
  items: Array<{
    projectId: mongoose.Types.ObjectId;
    productId: string;
    sizeId: string;
    quantity: number;
    options: Record<string, string>;
    price: number;
  }>;
  status: 'draft' | 'pending' | 'processing' | 'production' | 'shipped' | 'completed' | 'cancelled';
  totalPrice: number;
  paymentMethod?: string;
  shippingAddress?: Record<string, string>;
  productionPdfUrl?: string;
  notes?: string;
}

const orderSchema = new Schema<IOrder>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  items: [{
    projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
    productId: String,
    sizeId: String,
    quantity: { type: Number, default: 1 },
    options: { type: Schema.Types.Mixed, default: {} },
    price: { type: Number, default: 0 },
  }],
  status: {
    type: String,
    enum: ['draft', 'pending', 'processing', 'production', 'shipped', 'completed', 'cancelled'],
    default: 'draft',
  },
  totalPrice: { type: Number, default: 0 },
  paymentMethod: String,
  shippingAddress: Schema.Types.Mixed,
  productionPdfUrl: String,
  notes: String,
}, { timestamps: true });

export const Order = mongoose.model<IOrder>('Order', orderSchema);

// ---------- Upload ----------
export interface IUpload extends Document {
  userId: mongoose.Types.ObjectId;
  filename: string;
  originalName: string;
  mimetype: string;
  size: number;
  url: string;
  thumbnail?: string;
}

const uploadSchema = new Schema<IUpload>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  filename: { type: String, required: true },
  originalName: { type: String, required: true },
  mimetype: { type: String, required: true },
  size: { type: Number, required: true },
  url: { type: String, required: true },
  thumbnail: String,
}, { timestamps: true });

export const Upload = mongoose.model<IUpload>('Upload', uploadSchema);
