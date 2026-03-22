"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { CurrentWeatherWidget } from "@/components/dashboard/current-weather-widget";
import { HistoryChartWidget } from "@/components/dashboard/history-chart-widget";
import { TriggerList } from "@/components/triggers/trigger-list";
import { useDevices, useCurrentWeather, useWeatherHistory } from "@/hooks/use-weather";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CloudOff } from "lucide-react";

export default function WeatherDashboardPage() {
  const { devices, isLoading: isLoadingDevices } = useDevices();
  const [activeTab, setActiveTab] = useState<string>("indoor");
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);

  // Group devices by type
  const indoorDevices = devices?.filter(d => d.type === 'indoor') || [];
  const outdoorDevices = devices?.filter(d => d.type === 'outdoor') || [];

  // Determine current active devices list
  const activeDevices = activeTab === "indoor" ? indoorDevices : outdoorDevices;

  // Set default selected device if not set or if changing tabs
  if (!selectedDeviceId && activeDevices.length > 0) {
    setSelectedDeviceId(activeDevices[0].id);
  } else if (selectedDeviceId && activeDevices.length > 0 && !activeDevices.find(d => d.id === selectedDeviceId)) {
    setSelectedDeviceId(activeDevices[0].id);
  }

  // Fetch data for selected device
  const { weather: currentWeather, isLoading: isLoadingCurrent } = useCurrentWeather(selectedDeviceId);
  const { history: weatherHistory, isLoading: isLoadingHistory } = useWeatherHistory(selectedDeviceId);

  return (
    <MainLayout>
      <div className="flex flex-col gap-6 w-full max-w-6xl mx-auto">
        
        {/* Header & Device Selection */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-50">Tổng quan hệ thống</h1>
            <p className="text-slate-400 mt-1">
              Theo dõi dữ liệu môi trường và thiết lập quy luật phản hồi tự động.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Tabs 
              value={activeTab} 
              onValueChange={setActiveTab}
              className="w-full md:w-auto"
            >
              <TabsList className="grid w-full grid-cols-2 bg-slate-900 border border-slate-800 p-1">
                <TabsTrigger value="indoor" className="data-[state=active]:bg-slate-800 data-[state=active]:text-slate-50">Trong nhà</TabsTrigger>
                <TabsTrigger value="outdoor" className="data-[state=active]:bg-slate-800 data-[state=active]:text-slate-50">Ngoài trời</TabsTrigger>
              </TabsList>
            </Tabs>

            <Select 
              value={selectedDeviceId || ""} 
              onValueChange={setSelectedDeviceId}
              disabled={activeDevices.length === 0}
            >
              <SelectTrigger className="w-45 bg-slate-900 border-slate-800 focus:ring-cyan-500">
                <SelectValue placeholder="Chọn thiết bị" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-800 text-slate-100">
                {activeDevices.map(device => (
                  <SelectItem key={device.id} value={device.id} className="focus:bg-slate-800 focus:text-slate-50">
                    {device.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Content Area */}
        {isLoadingDevices ? (
          <div className="h-100 w-full flex items-center justify-center">
             <div className="animate-pulse flex flex-col items-center">
                <div className="w-12 h-12 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin mb-4" />
                <p className="text-slate-400">Đang tải danh sách thiết bị...</p>
             </div>
          </div>
        ) : activeDevices.length === 0 ? (
          <Card className="bg-slate-900/50 border-slate-800 border-dashed">
            <CardContent className="flex flex-col items-center justify-center h-75 text-slate-500">
              <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
                <CloudOff size={32} className="text-slate-600" />
              </div>
              <p className="text-lg font-medium">Không tìm thấy thiết bị</p>
              <p className="text-sm">Chưa có thiết bị nào được thiết lập cho khu vực này.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col gap-6 animate-in fade-in duration-500">
            {/* KPI Widgets */}
            <CurrentWeatherWidget 
              data={currentWeather || null} 
              isLoading={isLoadingCurrent} 
            />

            {/* Main Grid: Chart & Triggers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <HistoryChartWidget 
                  history={weatherHistory} 
                  isLoading={isLoadingHistory} 
                />
              </div>
              <div className="lg:col-span-1">
                {/* Reusing TriggerList but constraining its height here */}
                <div className="h-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
                   <div className="p-1 h-full max-h-100 lg:max-h-none overflow-y-auto">
                     <TriggerList selectedDeviceId={selectedDeviceId} />
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </MainLayout>
  );
}
