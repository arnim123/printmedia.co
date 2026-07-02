"use strict";
// ============================================================
// PrintCraft Studio — Additional Models
// Asset, Product, Category, Font, Order, Upload
// ============================================================
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Upload = exports.Order = exports.Font = exports.Category = exports.Product = exports.Asset = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const assetSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    type: { type: String, required: true, index: true },
    category: { type: String, required: true, index: true },
    tags: { type: [String], default: [] },
    url: { type: String, required: true },
    thumbnail: { type: String, required: true },
    isPremium: { type: Boolean, default: false },
}, { timestamps: true });
assetSchema.index({ name: 'text', tags: 'text' });
exports.Asset = mongoose_1.default.model('Asset', assetSchema);
const productSchema = new mongoose_1.Schema({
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
exports.Product = mongoose_1.default.model('Product', productSchema);
const categorySchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    icon: String,
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });
exports.Category = mongoose_1.default.model('Category', categorySchema);
const fontSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    family: { type: String, required: true },
    url: String,
    variants: { type: [String], default: ['400'] },
    category: { type: String, default: 'sans-serif' },
    isCustom: { type: Boolean, default: false },
    uploadedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });
exports.Font = mongoose_1.default.model('Font', fontSchema);
const orderSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    items: [{
            projectId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Project' },
            productId: String,
            sizeId: String,
            quantity: { type: Number, default: 1 },
            options: { type: mongoose_1.Schema.Types.Mixed, default: {} },
            price: { type: Number, default: 0 },
        }],
    status: {
        type: String,
        enum: ['draft', 'pending', 'processing', 'production', 'shipped', 'completed', 'cancelled'],
        default: 'draft',
    },
    totalPrice: { type: Number, default: 0 },
    paymentMethod: String,
    shippingAddress: mongoose_1.Schema.Types.Mixed,
    productionPdfUrl: String,
    notes: String,
}, { timestamps: true });
exports.Order = mongoose_1.default.model('Order', orderSchema);
const uploadSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    filename: { type: String, required: true },
    originalName: { type: String, required: true },
    mimetype: { type: String, required: true },
    size: { type: Number, required: true },
    url: { type: String, required: true },
    thumbnail: String,
}, { timestamps: true });
exports.Upload = mongoose_1.default.model('Upload', uploadSchema);
//# sourceMappingURL=index.js.map