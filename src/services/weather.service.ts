import { apiClient } from '@/lib/api-client';
import { Device, WeatherData, WeatherHistory } from '@/types/weather';

export const weatherService = {
  // Lấy danh sách thiết bị
  getDevices: async (): Promise<Device[]> => {
    // Gọi API thật, fallback mock nếu API chưa chuẩn
    return apiClient.get('/devices').then(res => res as any as Device[]).catch(() => [
      { id: 'dev-01', name: 'Ban công', type: 'outdoor', isActive: true },
      { id: 'dev-02', name: 'Phòng khách', type: 'indoor', isActive: true }
    ]);
  },

  // Lấy thời tiết hiện tại của một thiết bị
  getCurrentWeather: async (deviceId: string): Promise<WeatherData> => {
    return apiClient.get(`/weather/current?deviceId=${deviceId}`).then(res => res as any as WeatherData).catch(() => ({
      deviceId,
      temperature: 28.5 + (Math.random() * 2),
      humidity: 65 + (Math.random() * 10),
      light: 450 + (Math.random() * 100),
      isRaining: Math.random() > 0.8,
      timestamp: new Date().toISOString()
    }));
  },

  // Lấy lịch sử 24h qua
  getWeatherHistory24h: async (deviceId: string): Promise<WeatherData[]> => {
    return apiClient.get(`/weather/history?deviceId=${deviceId}&range=24h`).then(res => res as any as WeatherData[]).catch(() => {
      // Data Mock cho 24h
      const data: WeatherData[] = [];
      const now = new Date();
      for (let i = 24; i >= 0; i--) {
        const d = new Date(now.getTime() - i * 60 * 60 * 1000);
        data.push({
          deviceId,
          temperature: 25 + Math.random() * 8, // Dao động 25 - 33
          humidity: 60 + Math.random() * 30, // 60 - 90
          light: d.getHours() > 6 && d.getHours() < 18 ? 400 + Math.random() * 600 : 0, 
          isRaining: false,
          timestamp: d.toISOString()
        });
      }
      return data;
    });
  }
};
