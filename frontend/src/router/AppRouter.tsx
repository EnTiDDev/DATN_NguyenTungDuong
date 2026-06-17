import { Route, Routes } from 'react-router-dom';
import { PrivateRoute } from './PrivateRoute';
import { AdminRoute } from './AdminRoute';
import { AuthLayout } from '../layouts/AuthLayout';
import { MainLayout } from '../layouts/MainLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import DashboardPage from '../pages/DashboardPage';
import ProductsPage from '../pages/ProductsPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import InvestmentPage from '../pages/InvestmentPage';
import WalletPage from '../pages/WalletPage';
import TransactionsPage from '../pages/TransactionsPage';
import NotificationsPage from '../pages/NotificationsPage';
import ProfilePage from '../pages/ProfilePage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminUsersPage from '../pages/admin/AdminUsersPage';
import AdminProductsPage from '../pages/admin/AdminProductsPage';
import AdminTransactionsPage from '../pages/admin/AdminTransactionsPage';
import AdminInvestmentsPage from '../pages/admin/AdminInvestmentsPage';
import AdminNotificationsPage from '../pages/admin/AdminNotificationsPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/investment" element={<InvestmentPage />} />
          <Route path="/investment/:productId" element={<InvestmentPage />} />
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/wallet/deposit" element={<WalletPage defaultTab="deposit" />} />
          <Route path="/wallet/withdraw" element={<WalletPage defaultTab="withdraw" />} />
          <Route path="/wallet/transfer" element={<WalletPage defaultTab="transfer" />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/products" element={<AdminProductsPage />} />
          <Route path="/admin/transactions" element={<AdminTransactionsPage />} />
          <Route path="/admin/investments" element={<AdminInvestmentsPage />} />
          <Route path="/admin/notifications" element={<AdminNotificationsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
