import { api } from './api';
import { ApiResponse, Transaction, WalletSummary } from '../types';

export const walletService = {
  async summary() { const res = await api.get<ApiResponse<WalletSummary>>('/wallet'); return res.data.data; },
  async deposit(amount: number) { const res = await api.post<ApiResponse<Transaction>>('/wallet/deposit', { amount }); return res.data.data; },
  async withdraw(amount: number, bankName: string, bankAccount: string) { const res = await api.post<ApiResponse<Transaction>>('/wallet/withdraw', { amount, bankName, bankAccount }); return res.data.data; },
  async transfer(receiver: string, amount: number, content?: string) { const res = await api.post<ApiResponse<Transaction>>('/wallet/transfer', { receiver, amount, content }); return res.data.data; },
  async transactions(params?: Record<string,string|number>) { const res = await api.get<ApiResponse<Transaction[]>>('/wallet/transactions', { params }); return res.data; }
};
