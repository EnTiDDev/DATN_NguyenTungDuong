import { api } from './api';
import { ApiResponse, Category, Product } from '../types';

export const productService = {
  async list(params?: Record<string,string|number|undefined>) { const res = await api.get<ApiResponse<{ items: Product[]; categories: Category[] }>>('/products', { params }); return res.data; },
  async detail(id: string | number) { const res = await api.get<ApiResponse<Product>>(`/products/${id}`); return res.data.data; },
  async create(data: Partial<Product>) { const res = await api.post<ApiResponse<Product>>('/products', data); return res.data.data; },
  async update(id: number, data: Partial<Product>) { const res = await api.put<ApiResponse<Product>>(`/products/${id}`, data); return res.data.data; },
  async remove(id: number) { const res = await api.delete<ApiResponse<Product>>(`/products/${id}`); return res.data.data; }
};
