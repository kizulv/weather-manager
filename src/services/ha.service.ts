import axios, { AxiosError } from 'axios';

export const haService = {
  /**
   * Kiểm tra kết nối đến Home Assistant qua API Proxy nội bộ
   */
  testConnection: async (url: string, token: string) => {
    try {
      const response = await axios.post('/api/ha', {
        url,
        token,
        isTest: true
      });

      if (response.data && response.data.success) {
        return { success: true, message: response.data.message || 'Kết nối thành công' };
      }
      return { success: false, message: response.data.message || 'Lỗi không xác định' };
    } catch (error: unknown) {
      console.error('[haService.testConnection Error]:', error);
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError.response?.data?.message || axiosError.message || 'Không thể kết nối';
      return { success: false, message };
    }
  },

  /**
   * Gọi một service bất kỳ của Home Assistant qua API Proxy nội bộ
   */
  callService: async (url: string, token: string, domain: string, service: string, entityId?: string, serviceData = {}) => {
    try {
      const response = await axios.post('/api/ha', {
        url,
        token,
        domain,
        service,
        entityId,
        serviceData
      });

      return { success: true, data: response.data.data };
    } catch (error: unknown) {
      console.error('[haService.callService Error]:', error);
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError.response?.data?.message || axiosError.message || 'Lỗi khi gọi HA Service';
      return { success: false, error: message };
    }
  }
};
