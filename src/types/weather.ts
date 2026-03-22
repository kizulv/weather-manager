export interface Device {
  id: string; // Tương đương DeviceId
  name: string;
  type: 'indoor' | 'outdoor';
  location?: string;
  isActive: boolean;
}

export interface WeatherData {
  deviceId: string;
  temperature: number; // Nhiệt độ
  humidity: number; // Độ ẩm
  light: number; // Cường độ ánh sáng
  isRaining: boolean; // Trạng thái mưa
  timestamp: string; // Thời gian đo
}

export interface WeatherHistory {
  deviceId: string;
  data: WeatherData[];
}
