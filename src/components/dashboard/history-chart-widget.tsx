"use client";

import { WeatherData } from "@/types/weather";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { format } from "date-fns";
import { vi } from "date-fns/locale";

interface HistoryChartWidgetProps {
  history: WeatherData[];
  isLoading: boolean;
}

export function HistoryChartWidget({ history, isLoading }: HistoryChartWidgetProps) {
  if (isLoading) {
    return (
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-lg">Biến động môi trường (24h)</CardTitle>
          <div className="h-4 w-48 bg-slate-800 rounded animate-pulse" />
        </CardHeader>
        <CardContent>
          <div className="h-75 w-full bg-slate-800/50 rounded-xl animate-pulse" />
        </CardContent>
      </Card>
    );
  }

  if (!history || history.length === 0) {
    return (
      <Card className="bg-slate-900/50 border-slate-800 border-dashed">
        <CardHeader>
          <CardTitle className="text-lg text-slate-400">Biến động môi trường (24h)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-75 w-full flex items-center justify-center text-slate-500 bg-slate-900/20 rounded-xl">
            Chưa có dữ liệu lịch sử
          </div>
        </CardContent>
      </Card>
    );
  }

  // Format data for chart
  const chartData = history.map(d => ({
    time: format(new Date(d.timestamp), 'HH:mm', { locale: vi }),
    temperature: d.temperature,
    humidity: d.humidity,
    rawTimestamp: new Date(d.timestamp).getTime()
  })).sort((a, b) => a.rawTimestamp - b.rawTimestamp); // Đảm bảo sort theo thời gian tăng dần

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          Biến động môi trường (24h)
        </CardTitle>
        <CardDescription className="text-slate-400">
          Nhiệt độ và độ ẩm trong 24 giờ qua
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-75 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis 
                dataKey="time" 
                stroke="#64748b" 
                fontSize={12} 
                tickLine={false}
                axisLine={false}
                minTickGap={30}
              />
              <YAxis 
                yAxisId="left"
                stroke="#64748b" 
                fontSize={12} 
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}°C`}
              />
              <YAxis 
                yAxisId="right" 
                orientation="right" 
                stroke="#64748b" 
                fontSize={12} 
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                itemStyle={{ color: '#f8fafc' }}
                labelStyle={{ color: '#94a3b8', marginBottom: '8px' }}
              />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="temperature" 
                name="Nhiệt độ"
                stroke="#fb923c" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 6, fill: "#fb923c", stroke: "#0f172a", strokeWidth: 2 }}
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="humidity" 
                name="Độ ẩm"
                stroke="#38bdf8" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 6, fill: "#38bdf8", stroke: "#0f172a", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
