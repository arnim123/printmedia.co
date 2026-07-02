import mongoose, { Document } from 'mongoose';
export interface IAsset extends Document {
    name: string;
    type: 'icon' | 'illustration' | 'frame' | 'pattern' | 'texture' | 'clipart' | 'photo';
    category: string;
    tags: string[];
    url: string;
    thumbnail: string;
    isPremium: boolean;
}
export declare const Asset: mongoose.Model<IAsset, {}, {}, {}, mongoose.Document<unknown, {}, IAsset, {}, {}> & IAsset & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export interface IProduct extends Document {
    name: string;
    slug: string;
    category: string;
    description: string;
    sizes: Array<{
        id: string;
        name: string;
        width: number;
        height: number;
        label: string;
    }>;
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
    pricing: {
        basePrice: number;
        currency: string;
    };
    mockupImage?: string;
}
export declare const Product: mongoose.Model<IProduct, {}, {}, {}, mongoose.Document<unknown, {}, IProduct, {}, {}> & IProduct & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export interface ICategory extends Document {
    name: string;
    slug: string;
    description: string;
    icon: string;
    order: number;
    isActive: boolean;
}
export declare const Category: mongoose.Model<ICategory, {}, {}, {}, mongoose.Document<unknown, {}, ICategory, {}, {}> & ICategory & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export interface IFont extends Document {
    name: string;
    family: string;
    url: string;
    variants: string[];
    category: 'sans-serif' | 'serif' | 'display' | 'handwriting' | 'monospace';
    isCustom: boolean;
    uploadedBy?: mongoose.Types.ObjectId;
}
export declare const Font: mongoose.Model<IFont, {}, {}, {}, mongoose.Document<unknown, {}, IFont, {}, {}> & IFont & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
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
export declare const Order: mongoose.Model<IOrder, {}, {}, {}, mongoose.Document<unknown, {}, IOrder, {}, {}> & IOrder & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export interface IUpload extends Document {
    userId: mongoose.Types.ObjectId;
    filename: string;
    originalName: string;
    mimetype: string;
    size: number;
    url: string;
    thumbnail?: string;
}
export declare const Upload: mongoose.Model<IUpload, {}, {}, {}, mongoose.Document<unknown, {}, IUpload, {}, {}> & IUpload & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=index.d.ts.map