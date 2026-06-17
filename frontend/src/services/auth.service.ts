import { api } from './api';
import { ApiResponse, User } from '../types';

export const authService = {
  async login(email: string, password: string) {
    const res = await api.post<ApiResponse<{ user: User; accessToken: string; refreshToken: string }>>('/auth/login', { email, password });
    return res.data.data;
  },
  async register(data: { fullName: string; email: string; phone: string; password: string; confirmPassword: string }) {
    const res = await api.post<ApiResponse<User>>('/auth/register', data);
    return res.data.data;
  },
  async forgotPassword(email: string) {
    const res = await api.post<ApiResponse<{ demoOtp?: string }>>('/auth/forgot-password', { email });
    return res.data;
  },
  async me() {
    const res = await api.get<ApiResponse<User>>('/users/me');
    return res.data.data;
  },
  async logout(refreshToken: string) {
    await api.post('/auth/logout', { refreshToken });
  }
};
