"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Server, KeyRound, CheckCircle2, XCircle } from "lucide-react";

import { useSettingsStore } from "@/store/settings.store";
import { haService } from "@/services/ha.service";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function HaConfig() {
  const { haUrl, haToken, updateHaConfig } = useSettingsStore();

  const [url, setUrl] = useState(haUrl);
  const [token, setToken] = useState(haToken);
  const [isTesting, setIsTesting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Đồng bộ mỗi khi zustand thay đổi ngầm phía sau (nếu có)
  useEffect(() => {
    if (url !== haUrl) {
      const timer = setTimeout(() => setUrl(haUrl), 0);
      return () => clearTimeout(timer);
    }
  }, [haUrl, url, setUrl]);

  useEffect(() => {
    if (token !== haToken) {
      const timer = setTimeout(() => setToken(haToken), 0);
      return () => clearTimeout(timer);
    }
  }, [haToken, token, setToken]);

  const handleSave = () => {
    updateHaConfig(url, token);
    toast.success("Đã lưu cấu hình Home Assistant vào trình duyệt");
    setStatus('idle');
  };

  const handleTest = async () => {
    if (!url || !token) {
      toast.error("Vui lòng nhập đủ URL và Token trước khi Test");
      return;
    }
    
    setIsTesting(true);
    setStatus('idle');
    const result = await haService.testConnection(url, token);
    setIsTesting(false);

    if (result.success) {
      toast.success(result.message);
      setStatus('success');
    } else {
      toast.error(result.message);
      setStatus('error');
    }
  };

  return (
    <Card className="border-slate-800 bg-slate-900 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2 text-slate-50">
          <Server className="text-cyan-400" size={20} />
          Máy chủ Home Assistant
        </CardTitle>
        <CardDescription className="text-slate-400">
          Cấu hình kết nối đến máy chủ Home Assistant của bạn để có thể gửi lệnh điều khiển thiết bị thông minh.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="ha-url" className="text-slate-300">URL Máy chủ</Label>
          <Input 
            id="ha-url"
            placeholder="http://192.168.1.x:8123 hoặc https://ha.domain.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="bg-slate-950 border-slate-800 focus-visible:ring-cyan-500 text-slate-50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="ha-token" className="text-slate-300">Long-Lived Access Token</Label>
          <div className="relative">
            <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <Input 
              id="ha-token"
              type="password"
              placeholder="eyJhbGciOiJIUzI1NiIsInR..."
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="bg-slate-950 border-slate-800 focus-visible:ring-cyan-500 text-slate-50 pl-10"
            />
          </div>
          <p className="text-xs text-slate-500">
            Tạo token này trong Profile Home Assistant của bạn.
          </p>
        </div>

        {status === 'success' && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-md flex items-start gap-2 text-emerald-400 text-sm">
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
            <p>Kết nối thành công! Hệ thống đã sẵn sàng gửi lệnh.</p>
          </div>
        )}

        {status === 'error' && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-md flex items-start gap-2 text-rose-400 text-sm">
            <XCircle size={18} className="shrink-0 mt-0.5" />
            <p>Không kết nối được. Vui lòng kiểm tra lại URL có chặn CORS hay không, hoặc Token đã hết hạn chưa.</p>
          </div>
        )}

      </CardContent>
      <CardFooter className="flex justify-between border-t border-slate-800 pt-4">
        <Button 
          variant="outline" 
          onClick={handleTest}
          disabled={isTesting}
          className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
        >
          {isTesting ? "Đang thử..." : "Kiểm tra kết nối"}
        </Button>
        <Button 
          onClick={handleSave}
          className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-medium"
        >
          Lưu Cấu Hình
        </Button>
      </CardFooter>
    </Card>
  );
}
