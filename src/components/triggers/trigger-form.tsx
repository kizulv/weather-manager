"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Trigger, TriggerConditionType, TriggerOperator } from "@/types/trigger";
import { useTriggerStore } from "@/store/trigger.store";
import { useDevices } from "@/hooks/use-weather";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2, "Tên trigger phải có ít nhất 2 ký tự"),
  deviceId: z.string().min(1, "Vui lòng chọn thiết bị"),
  conditionType: z.enum(['temperature', 'humidity', 'light', 'isRaining'] as const),
  operator: z.enum(['>', '<', '==', '>=', '<='] as const),
  value: z.preprocess((val) => Number(val), z.number()),
  domain: z.string().min(1, "Cần domain HA (VD: switch)"),
  service: z.string().min(1, "Cần service HA (VD: turn_on)"),
  entityId: z.string().min(1, "Cần Entity ID (VD: switch.light_1)"),
});

interface TriggerFormProps {
  initialData?: Trigger;
  onSuccess: () => void;
}

export function TriggerForm({ initialData, onSuccess }: TriggerFormProps) {
  const { addTrigger, updateTrigger } = useTriggerStore();
  const { devices } = useDevices();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: initialData ? {
      name: initialData.name,
      deviceId: initialData.deviceId,
      conditionType: initialData.condition.type as any,
      operator: initialData.condition.operator as any,
      value: Number(initialData.condition.value),
      domain: initialData.action.domain,
      service: initialData.action.service,
      entityId: initialData.action.entityId,
    } : {
      name: "",
      deviceId: "",
      conditionType: "temperature" as any,
      operator: ">" as any,
      value: 30,
      domain: "switch",
      service: "turn_on",
      entityId: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const triggerData = {
      name: values.name,
      deviceId: values.deviceId,
      isEnabled: initialData ? initialData.isEnabled : true,
      condition: {
        type: values.conditionType as TriggerConditionType,
        operator: values.operator as TriggerOperator,
        value: values.value,
      },
      action: {
        domain: values.domain,
        service: values.service,
        entityId: values.entityId,
      },
    };

    if (initialData) {
      updateTrigger(initialData.id, triggerData);
      toast.success("Đã cập nhật Trigger!");
    } else {
      addTrigger(triggerData);
      toast.success("Đã thêm Trigger mới!");
    }
    onSuccess();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tên Trigger</FormLabel>
              <FormControl>
                <Input placeholder="Ví dụ: Bật quạt khi nóng" {...field} className="bg-slate-950 border-slate-800" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="deviceId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Thiết bị theo dõi</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-slate-950 border-slate-800 text-left">
                      <SelectValue placeholder="Chọn thiết bị" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-slate-900 border-slate-800 text-slate-100">
                    {devices.map((device) => (
                      <SelectItem key={device.id} value={device.id}>
                        {device.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="conditionType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Thông số</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-slate-950 border-slate-800">
                      <SelectValue placeholder="Chọn thông số" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-slate-900 border-slate-800 text-slate-100">
                    <SelectItem value="temperature">Nhiệt độ (°C)</SelectItem>
                    <SelectItem value="humidity">Độ ẩm (%)</SelectItem>
                    <SelectItem value="light">Ánh sáng (Lux)</SelectItem>
                    <SelectItem value="isRaining">Trạng thái mưa</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="operator"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Toán tử</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-slate-950 border-slate-800">
                      <SelectValue placeholder="Toán tử" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-slate-900 border-slate-800 text-slate-100">
                    <SelectItem value=">">{'>'}</SelectItem>
                    <SelectItem value="<">{'<'}</SelectItem>
                    <SelectItem value="==">{'=='}</SelectItem>
                    <SelectItem value=">=">{'>='}</SelectItem>
                    <SelectItem value="<=">{'<='}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="value"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Giá trị ngưỡng</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    {...field} 
                    onChange={(e) => field.onChange(e.target.valueAsNumber || 0)} 
                    className="bg-slate-950 border-slate-800" 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="pt-2 border-t border-slate-800">
          <FormLabel className="text-cyan-400 text-xs uppercase font-bold">Hành động Home Assistant</FormLabel>
          <div className="grid grid-cols-3 gap-2 mt-2">
             <FormField
              control={form.control}
              name="domain"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input placeholder="Domain" {...field} className="bg-slate-950 border-slate-800 text-xs" />
                  </FormControl>
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input placeholder="Service" {...field} className="bg-slate-950 border-slate-800 text-xs" />
                  </FormControl>
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="entityId"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input placeholder="Entity ID" {...field} className="bg-slate-950 border-slate-800 text-xs" />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button type="submit" className="bg-cyan-600 hover:bg-cyan-500 text-white w-full">
            {initialData ? "Lưu thay đổi" : "Tạo Trigger"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
