import axios from 'axios';
import Cookies from 'js-cookie';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://api.pcthanh.com',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request Interceptor: Thêm Token vào header mọi request
apiClient.interceptors.request.use(
  (config) => {
    const token = Cookies.get('pcthanh_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Bắt lỗi chung từ API
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // Có thể xử lý logout nếu mã lỗi 401 Unauthorized
    if (error.response?.status === 401) {
      Cookies.remove('pcthanh_token');
      // Thêm redirect server/client
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
