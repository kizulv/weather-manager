"use client";

import useSWR from 'swr';
import { weatherService } from '@/services/weather.service';
import { Device, WeatherData } from '@/types/weather';

export function useDevices() {
  const { data, error, isLoading, mutate } = useSWR<Device[]>('weather/devices', weatherService.getDevices);
  
  return {
    devices: data || [],
    isLoading,
    isError: error,
    mutate
  };
}

export function useCurrentWeather(deviceId: string | null) {
  // Chỉ fetch nếu có deviceId
  const { data, error, isLoading, mutate } = useSWR<WeatherData | null>(
    deviceId ? `weather/current/${deviceId}` : null,
    () => deviceId ? weatherService.getCurrentWeather(deviceId) : Promise.resolve(null),
    { refreshInterval: 60000 } // Tự làm mới sau 1 phút
  );
  
  return {
    weather: data,
    isLoading,
    isError: error,
    mutate
  };
}

export function useWeatherHistory(deviceId: string | null) {
  const { data, error, isLoading, mutate } = useSWR<WeatherData[]>(
    deviceId ? `weather/history/${deviceId}/24h` : null,
    () => deviceId ? weatherService.getWeatherHistory24h(deviceId) : Promise.resolve([]),
    { refreshInterval: 300000 } // History thì refresh chậm hơn (5 phút)
  );
  
  return {
    history: data || [],
    isLoading,
    isError: error,
    mutate
  };
}
