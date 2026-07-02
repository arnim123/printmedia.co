// ============================================================
// PrintCraft Studio — Main App Shell
// ============================================================

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Existing Editor (Do not modify)
import { EditorPage } from '@/features/editor/EditorPage';

// Storefront Layouts & Pages
import { StorefrontLayout } from '@/components/layout/StorefrontLayout';
import { HomePage } from '@/features/storefront/HomePage';
import { CatalogPage } from '@/features/storefront/CatalogPage';
import { ProductDetailPage } from '@/features/storefront/ProductDetailPage';
import { DesignMethodPage } from '@/features/storefront/DesignMethodPage';
import { TemplateBrowserPage } from '@/features/storefront/TemplateBrowserPage';
import { FileUploadPage } from '@/features/storefront/FileUploadPage';
import { CanvaImportPage } from '@/features/storefront/CanvaImportPage';
import { ProductConfigPage } from '@/features/storefront/ProductConfigPage';
import { CartPage } from '@/features/storefront/CartPage';
import { CheckoutPage } from '@/features/storefront/CheckoutPage';
import { OrderConfirmationPage } from '@/features/storefront/OrderConfirmationPage';

// Customer & Admin
import { CustomerDashboardPage } from '@/features/customer/CustomerDashboardPage';
import { AdminLayout } from '@/features/admin/AdminLayout';
import { AdminDashboardPage } from '@/features/admin/AdminDashboardPage';
import { AdminProductsPage } from '@/features/admin/AdminProductsPage';
import { AdminCategoriesPage } from '@/features/admin/AdminCategoriesPage';
import { AdminTemplatesPage } from '@/features/admin/AdminTemplatesPage';
import { AdminOrdersPage } from '@/features/admin/AdminOrdersPage';
import { AdminCustomersPage } from '@/features/admin/AdminCustomersPage';
import { AdminPricingPage } from '@/features/admin/AdminPricingPage';
import { AdminPromotionsPage } from '@/features/admin/AdminPromotionsPage';
import { AdminContentPage } from '@/features/admin/AdminContentPage';
import { AdminReportsPage } from '@/features/admin/AdminReportsPage';
import { AdminUsersPage } from '@/features/admin/AdminUsersPage';
import { AdminSettingsPage } from '@/features/admin/AdminSettingsPage';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 5 * 60 * 1000, retry: 1 },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public Storefront */}
          <Route element={<StorefrontLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/design-method/:slug" element={<DesignMethodPage />} />
            <Route path="/templates" element={<TemplateBrowserPage />} />
            <Route path="/upload" element={<FileUploadPage />} />
            <Route path="/canva-import" element={<CanvaImportPage />} />
            <Route path="/configure" element={<ProductConfigPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
            
            {/* Customer Account */}
            <Route path="/account" element={<CustomerDashboardPage />} />
          </Route>

          {/* Admin Panel */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="templates" element={<AdminTemplatesPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="customers" element={<AdminCustomersPage />} />
            <Route path="pricing" element={<AdminPricingPage />} />
            <Route path="promotions" element={<AdminPromotionsPage />} />
            <Route path="content" element={<AdminContentPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
            <Route path="*" element={<div className="p-6">Page Under Construction</div>} />
          </Route>

          {/* Existing Editor */}
          <Route path="/editor" element={<EditorPage />} />
          <Route path="/editor/:projectId" element={<EditorPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
