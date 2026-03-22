import { HaConfig } from "@/components/settings/ha-config";

export const metadata = {
  title: "Cài đặt - Weather Manager",
};

export default function SettingsPage() {
  return (
    <div className="flex-1 w-full max-w-4xl mx-auto p-4 md:p-8 pt-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-cyan-400 mb-2">Cài Đặt Hệ Thống</h1>
        <p className="text-slate-400">
          Quản lý các kết nối ngoại vi và tuỳ chỉnh tài khoản của bạn.
        </p>
      </div>

      <div className="grid gap-6">
        <HaConfig />
      </div>
    </div>
  );
}
