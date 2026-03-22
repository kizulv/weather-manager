"use client";

import { useEffect } from "react";
import { useDevices } from "@/hooks/use-weather";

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
        // Giả lập lấy data current cho tất cả devices để chạy logic
        // (Trong thực tế cần loop qua useCurrentWeather hoặc có API tổng hợp)
        // Ở đây ta gọi logic engine với mảng rỗng để test cấu trúc
        // và sẽ trigger thật khi Dashboard load data.
        
        // await runTriggerLogic(allWeatherData);
      }
    };

    const interval = setInterval(handleSync, 30000); // 30s check 1 lần
    return () => clearInterval(interval);
  }, [devices]);

  return <>{children}</>;
}
