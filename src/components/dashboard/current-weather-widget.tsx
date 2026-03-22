"use client";

import { WeatherData } from "@/types/weather";
import { Card, CardContent } from "@/components/ui/card";
import { Thermometer, Droplets, Sun, CloudRain } from "lucide-react";
import { cn } from "@/lib/utils";

interface CurrentWeatherWidgetProps {
  data: WeatherData | null;
  isLoading: boolean;
}

export function CurrentWeatherWidget({ data, isLoading }: CurrentWeatherWidgetProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="bg-slate-900 border-slate-800">
            <CardContent className="p-6 h-30 bg-slate-800/50 rounded-xl" />
          </Card>
        ))}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="bg-slate-900/50 border-slate-800 border-dashed">
            <CardContent className="p-6 h-30 flex items-center justify-center text-slate-500">
              Chưa có dữ liệu
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const kpis = [
    {
      title: "Nhiệt độ",
      value: `${data.temperature}°C`,
      icon: Thermometer,
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      borderColor: "border-orange-500/20"
    },
    {
      title: "Độ ẩm",
      value: `${data.humidity}%`,
      icon: Droplets,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      borderColor: "border-blue-500/20"
    },
    {
      title: "Ánh sáng",
      value: `${data.light} lux`,
      icon: Sun,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      borderColor: "border-yellow-500/20"
    },
    {
      title: "Trạng thái",
      value: data.isRaining ? "Có mưa" : "Tạnh ráo",
      icon: CloudRain,
      color: data.isRaining ? "text-cyan-400" : "text-slate-400",
      bg: data.isRaining ? "bg-cyan-500/10" : "bg-slate-500/10",
      borderColor: data.isRaining ? "border-cyan-500/20" : "border-slate-500/20"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, idx) => (
        <Card 
          key={idx} 
          className={cn(
            "bg-slate-900/50 border-slate-800 backdrop-blur-sm transition-all hover:bg-slate-900 hover:border-slate-700",
            kpi.borderColor
          )}
        >
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">{kpi.title}</p>
                <div className="text-2xl font-bold tracking-tight text-slate-50">
                  {kpi.value}
                </div>
              </div>
              <div className={cn("p-2 rounded-lg", kpi.bg, kpi.color)}>
                <kpi.icon size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
