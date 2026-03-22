"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import Cookies from "js-cookie";

import { useAuthStore } from "@/store/auth.store";
import { authService } from "@/services/auth.service";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CloudLightning } from "lucide-react";

const loginSchema = z.object({
  email: z.string().min(1, { message: "Email hoặc username không được để trống" }),
  password: z.string().min(6, { message: "Mật khẩu tối thiểu 6 ký tự" }),
});

export function LoginForm() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof loginSchema>) {
    try {
      setIsLoading(true);
      const res = await authService.login({
        email: values.email, // API có thể nhận email hoặc username
        password: values.password,
      });

      if (res && res.token) {
        // Lưu token vào Cookie trong 7 ngày
        Cookies.set("pcthanh_token", res.token, { expires: 7 });
        
        // Lưu user context
        login(res.user || { email: values.email });
        
        toast.success("Đăng nhập thành công!");
        router.push("/weather");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md border-slate-800 bg-slate-900/50 backdrop-blur-sm shadow-xl shadow-cyan-500/5">
      <CardHeader className="space-y-1 flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mb-2 text-cyan-400">
          <CloudLightning size={24} />
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight text-slate-50">Đăng nhập</CardTitle>
        <CardDescription className="text-slate-400">
          Sử dụng tài khoản api.pcthanh.com để tiếp tục
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-300">Email hoặc Username</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="admin@example.com" 
                      {...field} 
                      className="bg-slate-950 border-slate-800 text-slate-50 focus-visible:ring-cyan-500"
                    />
                  </FormControl>
                  <FormMessage className="text-rose-500" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-300">Mật khẩu</FormLabel>
                  <FormControl>
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      {...field} 
                      className="bg-slate-950 border-slate-800 text-slate-50 focus-visible:ring-cyan-500"
                    />
                  </FormControl>
                  <FormMessage className="text-rose-500" />
                </FormItem>
              )}
            />
            <Button 
              type="submit" 
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-semibold"
              disabled={isLoading}
            >
              {isLoading ? "Đang đăng nhập..." : "Vào hệ thống"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
