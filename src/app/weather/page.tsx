import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function WeatherDashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-3xl font-bold text-cyan-400 mb-4">Dashboard Thời Tiết (Protected)</h1>
      <p className="text-slate-400 mb-8 max-w-md text-center">
        Chào mừng bạn đã đăng nhập thành công! Đây là khu vực được bảo vệ bởi Middleware. 
      </p>
      
      <div className="flex gap-4">
        <Link href="/">
          <Button variant="outline" className="border-slate-800">
            Về Home (sẽ tự redirect lại đây)
          </Button>
        </Link>
      </div>
    </div>
  );
}
