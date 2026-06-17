import { api } from './api';
import { ApiResponse, Investment } from '../types';

export const investmentService = {
  async list(params?: Record<string,string|number>) { const res = await api.get<ApiResponse<Investment[]>>('/investments', { params }); return res.data; },
  async calculate(productId: number, amount: number) { const res = await api.post<ApiResponse<any>>('/investments/calculate-profit', { productId, amount }); return res.data.data; },
  async create(productId: number, amount: number) { const res = await api.post<ApiResponse<Investment>>('/investments', { productId, amount }); return res.data.data; },
  async complete(id: number) { const res = await api.post<ApiResponse<Investment>>(`/investments/${id}/complete`); return res.data.data; }
};
