import { api } from './api';
import { ApiResponse, NotificationItem } from '../types';

export const notificationService = {
  async list() { const res = await api.get<ApiResponse<NotificationItem[]>>('/notifications'); return res.data.data; },
  async read(id: number) { await api.put(`/notifications/${id}/read`); },
  async readAll() { await api.put('/notifications/read-all'); },
  async remove(id: number) { await api.delete(`/notifications/${id}`); }
};
