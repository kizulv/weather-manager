import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CloudSun, ShieldCheck, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-slate-950 text-slate-50 relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -z-10" />

      <div className="flex flex-col items-center text-center z-10 max-w-3xl">
        <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center mb-8 shadow-2xl">
          <CloudSun size={48} className="text-cyan-400" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Weather<span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500">Manager</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
          Nền tảng quản lý thời tiết thông minh cá nhân hóa. Tự động hóa thiết bị nhà thông minh của bạn với Home Assistant dựa trên điều kiện thực tế theo thời gian thực.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full text-left">
           <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl backdrop-blur-md">
             <CloudSun className="text-cyan-400 mb-4" size={24} />
             <h3 className="font-bold text-slate-200 mb-2">Đa Thiết Bị</h3>
             <p className="text-sm text-slate-400">Theo dõi thông số đo đạc từ nhiều cảm biến Trong nhà & Ngoài trời.</p>
           </div>
           <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl backdrop-blur-md">
             <Zap className="text-yellow-400 mb-4" size={24} />
             <h3 className="font-bold text-slate-200 mb-2">Smart Triggers</h3>
             <p className="text-sm text-slate-400">Thiết lập các quy luật tự động hóa siêu tốc và linh hoạt.</p>
           </div>
           <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl backdrop-blur-md">
             <ShieldCheck className="text-green-400 mb-4" size={24} />
             <h3 className="font-bold text-slate-200 mb-2">Kết nối An toàn</h3>
             <p className="text-sm text-slate-400">Gọi Service của Home Assistant qua API nội bộ, không lộ token.</p>
           </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/weather">
            <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white w-full sm:w-auto px-8 h-12 text-md">
              Mở Dashboard
            </Button>
          </Link>
          <Link href="/settings">
            <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 w-full sm:w-auto px-8 h-12 text-md">
              Cấu hình Home Assistant
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
