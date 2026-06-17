import { api } from './api';
import { ApiResponse, Investment, Product, Transaction, User } from '../types';

export const adminService = {
  async dashboard() { const res = await api.get<ApiResponse<any>>('/admin/dashboard'); return res.data.data; },
  async users(params?: Record<string,string|number>) { const res = await api.get<ApiResponse<User[]>>('/admin/users', { params }); return res.data; },
  async updateUserStatus(id: number, status: string) { const res = await api.put<ApiResponse<User>>(`/admin/users/${id}/status`, { status }); return res.data.data; },
  async transactions(params?: Record<string,string|number|undefined>) { const res = await api.get<ApiResponse<Transaction[]>>('/admin/transactions', { params }); return res.data; },
  async approveTransaction(id: number) { const res = await api.put<ApiResponse<Transaction>>(`/admin/transactions/${id}/approve`); return res.data.data; },
  async rejectTransaction(id: number) { const res = await api.put<ApiResponse<Transaction>>(`/admin/transactions/${id}/reject`); return res.data.data; },
  async investments(params?: Record<string,string|number>) { const res = await api.get<ApiResponse<Investment[]>>('/admin/investments', { params }); return res.data; },
  async products(params?: Record<string,string|number|undefined>) { const res = await api.get<ApiResponse<{ items: Product[] }>>('/products', { params }); return res.data; }
};
