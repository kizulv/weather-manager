import axios from 'axios';

export const haService = {
  /**
   * Kiểm tra kết nối đến Home Assistant
   */
  testConnection: async (url: string, token: string) => {
    try {
      // Endpoint kiểm tra API gốc của Home Assistant
      const response = await axios.get(`${url.replace(/\/$/, '')}/api/`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        timeout: 5000,
      });

      // Nếu trả về `{ message: "API running." }` thì thành công
      if (response.data && response.data.message === 'API running.') {
        return { success: true, message: 'Kết nối Home Assistant thành công' };
      }
      return { success: false, message: 'URL đúng nhưng phản hồi cấu trúc không quen thuộc' };
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        return { success: false, message: 'Lỗi xác thực: Long-lived Token không hợp lệ' };
      }
      return { success: false, message: `Không thể kết nối đến Home Assistant (${(error as Error).message})` };
    }
  },

  /**
   * Gọi một service bất kỳ của Home Assistant (Ví dụ: switch.turn_on)
   */
  callService: async (url: string, token: string, domain: string, service: string, entityId?: string, serviceData = {}) => {
    try {
      const payload = entityId ? { entity_id: entityId, ...serviceData } : serviceData;
      const response = await axios.post(
        `${url.replace(/\/$/, '')}/api/services/${domain}/${service}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return { success: true, data: response.data };
    } catch (error: unknown) {
      console.error('Lỗi khi gọi HA Service', error);
      return { success: false, error: (error as Error).message };
    }
  }
};
