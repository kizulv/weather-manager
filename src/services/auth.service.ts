import { apiClient } from '@/lib/api-client';
import type { LoginRequest, LoginResponse } from '@/types/auth';

export const authService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    // API pcthanh.com/login nhận vào username & password (theo specs phổ biến) hoặc email
    return apiClient.post('/login', data);
  },
  getProfile: async () => {
    // Giả định có endpoint lấy profile
    return apiClient.get('/profile');
  }
};
