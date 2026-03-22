"use client";

import { useEffect } from "react";
import { useDevices } from "@/hooks/use-weather";
import { weatherService } from "@/services/weather.service";
import { runTriggerLogic } from "@/lib/logic-engine";
import { WeatherData } from "@/types/weather";

/**
 * Component này không hiển thị gì cả, chịu trách nhiệm chạy Logic Engine
 * mỗi khi dữ liệu thời tiết của các thiết bị thay đổi.
 */
export function LogicEngineProvider({ children }: { children: React.ReactNode }) {
  const { devices } = useDevices();
  
  // Ở bản MVP này, ta sẽ fetch data của từng device để trigger
  // Trong thực tế, có thể cần một API lấy all weather list sẽ tối ưu hơn
  // Hiện tại ta sẽ mô phỏng việc trigger dựa trên dữ liệu thiết bị đầu tiên hoặc danh sách
  
  useEffect(() => {
    const handleSync = async () => {
      if (devices.length > 0) {
        try {
          // Fetch current weather for all devices
          const weatherPromises = devices.map(device => 
            weatherService.getCurrentWeather(device.id)
          );
          
          const results = await Promise.all(weatherPromises);
          const allWeatherData = results.filter((data): data is WeatherData => data !== null);
          
          if (allWeatherData.length > 0) {
            console.log(`[LogicEngineProvider] Chạy logic cho ${allWeatherData.length} thiết bị`);
            await runTriggerLogic(allWeatherData);
          }
        } catch (error) {
          console.error('[LogicEngineProvider Sync Error]:', error);
        }
      }
    };

    // Chạy ngay lần đầu
    handleSync();

    const interval = setInterval(handleSync, 60000); // 1 phút check 1 lần (tăng lên để tránh spam API)
    return () => clearInterval(interval);
  }, [devices]);

  return <>{children}</>;
}
