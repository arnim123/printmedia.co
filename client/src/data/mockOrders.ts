// ============================================================
// PrintCraft Platform — Mock Orders & Customers Data
// ============================================================

export interface MockOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: MockOrderItem[];
  status: 'pending' | 'processing' | 'printing' | 'shipped' | 'delivered' | 'cancelled';
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
  notes?: string;
}

export interface MockOrderItem {
  id: string;
  productName: string;
  productSlug: string;
  size: string;
  paper: string;
  finish: string;
  lamination: string;
  sides: string;
  quantity: number;
  unitPrice: number;
  total: number;
  designThumbnail: string;
}

export interface Address {
  id: string;
  label: string;
  firstName: string;
  lastName: string;
  company?: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface MockCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  joinedAt: string;
  totalOrders: number;
  totalSpent: number;
  status: 'active' | 'inactive';
  addresses: Address[];
  lastOrderAt: string;
}

export interface SavedDesign {
  id: string;
  name: string;
  productType: string;
  productName: string;
  thumbnail: string;
  createdAt: string;
  updatedAt: string;
  colors: string[];
}

export interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  format: string;
  resolution: string;
  uploadedAt: string;
  status: 'validated' | 'needs-review' | 'rejected';
  thumbnail: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  orderId: string;
  amount: number;
  status: 'paid' | 'unpaid' | 'overdue';
  issuedAt: string;
  dueAt: string;
  paidAt?: string;
}

export const MOCK_ADDRESSES: Address[] = [
  { id: 'addr-1', label: 'Home', firstName: 'Alex', lastName: 'Johnson', line1: '1234 Oak Avenue', line2: 'Apt 5B', city: 'San Francisco', state: 'CA', zip: '94102', country: 'United States', phone: '+1 (415) 555-0123', isDefault: true },
  { id: 'addr-2', label: 'Office', firstName: 'Alex', lastName: 'Johnson', company: 'PrintCraft Inc.', line1: '567 Market Street', line2: 'Suite 1200', city: 'San Francisco', state: 'CA', zip: '94105', country: 'United States', phone: '+1 (415) 555-0456' },
  { id: 'addr-3', label: 'Warehouse', firstName: 'Alex', lastName: 'Johnson', company: 'PrintCraft Inc.', line1: '890 Industrial Blvd', city: 'Oakland', state: 'CA', zip: '94607', country: 'United States', phone: '+1 (510) 555-0789' },
];

export const MOCK_ORDERS: MockOrder[] = [
  {
    id: 'ord-1', orderNumber: 'ORD-2025-00847', customerId: 'cust-1', customerName: 'Alex Johnson', customerEmail: 'alex@example.com',
    items: [
      { id: 'oi-1', productName: 'Business Cards', productSlug: 'business-cards', size: 'Standard (3.5 × 2 in)', paper: 'Premium Cotton 350gsm', finish: 'Soft Touch', lamination: 'Matte Lamination', sides: 'Double-sided', quantity: 500, unitPrice: 0.16, total: 80.00, designThumbnail: '' },
    ],
    status: 'delivered', subtotal: 80.00, tax: 6.40, shipping: 5.99, discount: 0, total: 92.39,
    shippingAddress: MOCK_ADDRESSES[0], paymentMethod: 'Visa •••• 4242',
    createdAt: '2025-06-15T10:30:00Z', updatedAt: '2025-06-20T14:00:00Z', trackingNumber: 'TRK-9847362', estimatedDelivery: '2025-06-22',
  },
  {
    id: 'ord-2', orderNumber: 'ORD-2025-00891', customerId: 'cust-1', customerName: 'Alex Johnson', customerEmail: 'alex@example.com',
    items: [
      { id: 'oi-2', productName: 'Flyers', productSlug: 'flyers', size: 'A4 (210 × 297 mm)', paper: 'Glossy 170gsm', finish: 'No Finish', lamination: 'Gloss Lamination', sides: 'Double-sided', quantity: 250, unitPrice: 0.25, total: 62.50, designThumbnail: '' },
      { id: 'oi-3', productName: 'Stickers', productSlug: 'stickers', size: '3 × 3 in', paper: 'Glossy Vinyl', finish: 'UV Coating', lamination: 'No Lamination', sides: 'Single-sided', quantity: 500, unitPrice: 0.07, total: 35.00, designThumbnail: '' },
    ],
    status: 'shipped', subtotal: 97.50, tax: 7.80, shipping: 8.99, discount: 10.00, total: 104.29,
    shippingAddress: MOCK_ADDRESSES[1], paymentMethod: 'Mastercard •••• 5555',
    createdAt: '2025-06-25T09:15:00Z', updatedAt: '2025-06-28T11:00:00Z', trackingNumber: 'TRK-1123847', estimatedDelivery: '2025-07-02',
  },
  {
    id: 'ord-3', orderNumber: 'ORD-2025-00923', customerId: 'cust-1', customerName: 'Alex Johnson', customerEmail: 'alex@example.com',
    items: [
      { id: 'oi-4', productName: 'Roll-up Banners', productSlug: 'banners', size: '85 × 200 cm', paper: 'Premium PVC 510gsm', finish: 'Standard', lamination: 'No Lamination', sides: 'Single-sided', quantity: 2, unitPrice: 79.99, total: 159.98, designThumbnail: '' },
    ],
    status: 'printing', subtotal: 159.98, tax: 12.80, shipping: 14.99, discount: 0, total: 187.77,
    shippingAddress: MOCK_ADDRESSES[2], paymentMethod: 'PayPal',
    createdAt: '2025-06-29T16:45:00Z', updatedAt: '2025-06-30T08:00:00Z', estimatedDelivery: '2025-07-07',
  },
  {
    id: 'ord-4', orderNumber: 'ORD-2025-00945', customerId: 'cust-1', customerName: 'Alex Johnson', customerEmail: 'alex@example.com',
    items: [
      { id: 'oi-5', productName: 'Brochures', productSlug: 'brochures', size: 'A4 Tri-fold', paper: 'Satin 300gsm', finish: 'UV Spot Coating', lamination: 'Silk Lamination', sides: 'Double-sided', quantity: 100, unitPrice: 1.50, total: 150.00, designThumbnail: '' },
    ],
    status: 'processing', subtotal: 150.00, tax: 12.00, shipping: 9.99, discount: 15.00, total: 156.99,
    shippingAddress: MOCK_ADDRESSES[0], paymentMethod: 'Visa •••• 4242',
    createdAt: '2025-07-01T08:30:00Z', updatedAt: '2025-07-01T08:30:00Z', estimatedDelivery: '2025-07-08',
  },
  {
    id: 'ord-5', orderNumber: 'ORD-2025-00967', customerId: 'cust-1', customerName: 'Alex Johnson', customerEmail: 'alex@example.com',
    items: [
      { id: 'oi-6', productName: 'T-Shirts', productSlug: 't-shirts', size: 'Front Print (12 × 16 in)', paper: '100% Cotton', finish: 'DTG Print', lamination: 'N/A', sides: 'Front Only', quantity: 50, unitPrice: 16.99, total: 849.50, designThumbnail: '' },
    ],
    status: 'pending', subtotal: 849.50, tax: 67.96, shipping: 0, discount: 84.95, total: 832.51,
    shippingAddress: MOCK_ADDRESSES[1], paymentMethod: 'Visa •••• 4242',
    createdAt: '2025-07-02T06:00:00Z', updatedAt: '2025-07-02T06:00:00Z', estimatedDelivery: '2025-07-10',
  },
];

export const MOCK_SAVED_DESIGNS: SavedDesign[] = [
  { id: 'sd-1', name: 'Corporate Business Card v3', productType: 'business-card', productName: 'Business Cards', thumbnail: '', createdAt: '2025-06-10T10:00:00Z', updatedAt: '2025-06-15T09:30:00Z', colors: ['#6366F1', '#1F2937', '#FFFFFF'] },
  { id: 'sd-2', name: 'Summer Sale Flyer', productType: 'flyer', productName: 'Flyers', thumbnail: '', createdAt: '2025-06-20T14:00:00Z', updatedAt: '2025-06-25T08:00:00Z', colors: ['#F59E0B', '#EF4444', '#FFFFFF'] },
  { id: 'sd-3', name: 'Product Launch Banner', productType: 'banner', productName: 'Roll-up Banners', thumbnail: '', createdAt: '2025-06-22T11:00:00Z', updatedAt: '2025-06-29T16:00:00Z', colors: ['#3B82F6', '#1E40AF', '#DBEAFE'] },
  { id: 'sd-4', name: 'Team T-Shirt Design', productType: 'tshirt', productName: 'T-Shirts', thumbnail: '', createdAt: '2025-06-28T09:00:00Z', updatedAt: '2025-07-01T10:00:00Z', colors: ['#10B981', '#064E3B', '#ECFDF5'] },
  { id: 'sd-5', name: 'Holiday Invitation', productType: 'invitation', productName: 'Invitations', thumbnail: '', createdAt: '2025-05-15T13:00:00Z', updatedAt: '2025-05-20T15:00:00Z', colors: ['#EC4899', '#BE185D', '#FDF2F8'] },
  { id: 'sd-6', name: 'Brand Sticker Pack', productType: 'sticker', productName: 'Stickers', thumbnail: '', createdAt: '2025-06-01T16:00:00Z', updatedAt: '2025-06-05T12:00:00Z', colors: ['#8B5CF6', '#5B21B6', '#EDE9FE'] },
];

export const MOCK_UPLOADED_FILES: UploadedFile[] = [
  { id: 'uf-1', name: 'company-logo-cmyk.pdf', type: 'application/pdf', size: '2.4 MB', format: 'PDF', resolution: '300 DPI', uploadedAt: '2025-06-10T10:00:00Z', status: 'validated', thumbnail: '' },
  { id: 'uf-2', name: 'product-photo-front.png', type: 'image/png', size: '5.1 MB', format: 'PNG', resolution: '300 DPI', uploadedAt: '2025-06-15T14:00:00Z', status: 'validated', thumbnail: '' },
  { id: 'uf-3', name: 'banner-artwork.ai', type: 'application/illustrator', size: '18.7 MB', format: 'AI', resolution: 'Vector', uploadedAt: '2025-06-20T09:00:00Z', status: 'validated', thumbnail: '' },
  { id: 'uf-4', name: 'event-photo.jpg', type: 'image/jpeg', size: '3.2 MB', format: 'JPEG', resolution: '150 DPI', uploadedAt: '2025-06-25T16:00:00Z', status: 'needs-review', thumbnail: '' },
  { id: 'uf-5', name: 'draft-design.psd', type: 'image/vnd.adobe.photoshop', size: '45.3 MB', format: 'PSD', resolution: '300 DPI', uploadedAt: '2025-06-28T11:00:00Z', status: 'validated', thumbnail: '' },
];

export const MOCK_INVOICES: Invoice[] = [
  { id: 'inv-1', invoiceNumber: 'INV-2025-00847', orderId: 'ord-1', amount: 92.39, status: 'paid', issuedAt: '2025-06-15T10:30:00Z', dueAt: '2025-07-15T10:30:00Z', paidAt: '2025-06-15T10:30:00Z' },
  { id: 'inv-2', invoiceNumber: 'INV-2025-00891', orderId: 'ord-2', amount: 104.29, status: 'paid', issuedAt: '2025-06-25T09:15:00Z', dueAt: '2025-07-25T09:15:00Z', paidAt: '2025-06-25T09:15:00Z' },
  { id: 'inv-3', invoiceNumber: 'INV-2025-00923', orderId: 'ord-3', amount: 187.77, status: 'unpaid', issuedAt: '2025-06-29T16:45:00Z', dueAt: '2025-07-29T16:45:00Z' },
  { id: 'inv-4', invoiceNumber: 'INV-2025-00945', orderId: 'ord-4', amount: 156.99, status: 'unpaid', issuedAt: '2025-07-01T08:30:00Z', dueAt: '2025-08-01T08:30:00Z' },
  { id: 'inv-5', invoiceNumber: 'INV-2025-00967', orderId: 'ord-5', amount: 832.51, status: 'unpaid', issuedAt: '2025-07-02T06:00:00Z', dueAt: '2025-08-02T06:00:00Z' },
];

export const MOCK_CUSTOMERS: MockCustomer[] = [
  { id: 'cust-1', name: 'Alex Johnson', email: 'alex@example.com', phone: '+1 (415) 555-0123', avatar: '', joinedAt: '2024-03-15T00:00:00Z', totalOrders: 23, totalSpent: 4567.89, status: 'active', addresses: MOCK_ADDRESSES, lastOrderAt: '2025-07-02T06:00:00Z' },
  { id: 'cust-2', name: 'Sarah Chen', email: 'sarah.chen@company.com', phone: '+1 (212) 555-0234', avatar: '', joinedAt: '2024-05-20T00:00:00Z', totalOrders: 15, totalSpent: 2890.50, status: 'active', addresses: [], lastOrderAt: '2025-06-28T00:00:00Z' },
  { id: 'cust-3', name: 'Michael Brown', email: 'mbrown@startup.io', phone: '+1 (310) 555-0345', avatar: '', joinedAt: '2024-08-10T00:00:00Z', totalOrders: 8, totalSpent: 1234.00, status: 'active', addresses: [], lastOrderAt: '2025-06-15T00:00:00Z' },
  { id: 'cust-4', name: 'Emily Rodriguez', email: 'emily.r@design.co', phone: '+1 (305) 555-0456', avatar: '', joinedAt: '2024-11-01T00:00:00Z', totalOrders: 31, totalSpent: 8920.75, status: 'active', addresses: [], lastOrderAt: '2025-07-01T00:00:00Z' },
  { id: 'cust-5', name: 'David Kim', email: 'david.kim@agency.net', phone: '+1 (206) 555-0567', avatar: '', joinedAt: '2025-01-15T00:00:00Z', totalOrders: 5, totalSpent: 567.30, status: 'active', addresses: [], lastOrderAt: '2025-05-20T00:00:00Z' },
  { id: 'cust-6', name: 'Lisa Wang', email: 'lwang@corp.com', phone: '+1 (408) 555-0678', avatar: '', joinedAt: '2024-06-01T00:00:00Z', totalOrders: 19, totalSpent: 3456.25, status: 'active', addresses: [], lastOrderAt: '2025-06-30T00:00:00Z' },
  { id: 'cust-7', name: 'James Mitchell', email: 'jmitchell@print.biz', phone: '+1 (312) 555-0789', avatar: '', joinedAt: '2024-09-20T00:00:00Z', totalOrders: 2, totalSpent: 189.98, status: 'inactive', addresses: [], lastOrderAt: '2025-02-10T00:00:00Z' },
  { id: 'cust-8', name: 'Anna Petrov', email: 'anna.p@events.org', phone: '+1 (617) 555-0890', avatar: '', joinedAt: '2025-02-01T00:00:00Z', totalOrders: 12, totalSpent: 2345.60, status: 'active', addresses: [], lastOrderAt: '2025-06-29T00:00:00Z' },
];

export const ORDER_STATUS_CONFIG: Record<string, { label: string; color: string; bgColor: string }> = {
  pending: { label: 'Pending', color: '#F59E0B', bgColor: '#FEF3C7' },
  processing: { label: 'Processing', color: '#3B82F6', bgColor: '#DBEAFE' },
  printing: { label: 'Printing', color: '#8B5CF6', bgColor: '#EDE9FE' },
  shipped: { label: 'Shipped', color: '#14B8A6', bgColor: '#CCFBF1' },
  delivered: { label: 'Delivered', color: '#10B981', bgColor: '#D1FAE5' },
  cancelled: { label: 'Cancelled', color: '#EF4444', bgColor: '#FEE2E2' },
};
