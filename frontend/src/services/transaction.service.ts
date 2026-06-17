import { api } from './api';
import { ApiResponse, Transaction } from '../types';

export const transactionService = {
  async list(params?: Record<string,string|number|undefined>) { const res = await api.get<ApiResponse<Transaction[]>>('/transactions', { params }); return res.data; }
};
