"use client";

import { useState } from "react";
import { Plus, Sliders } from "lucide-react";
import { useTriggerStore } from "@/store/trigger.store";
import { TriggerCard } from "./trigger-card";
import { TriggerForm } from "./trigger-form";
import { Trigger } from "@/types/trigger";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function TriggerList({ selectedDeviceId }: { selectedDeviceId?: string | null }) {
  const { triggers } = useTriggerStore();
  const filteredTriggers = selectedDeviceId ? triggers.filter(t => t.deviceId === selectedDeviceId) : triggers;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTrigger, setEditingTrigger] = useState<Trigger | undefined>(undefined);

  const handleEdit = (trigger: Trigger) => {
    setEditingTrigger(trigger);
    setIsModalOpen(true);
  };

  const handleOpenChange = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) setEditingTrigger(undefined);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="text-cyan-400" size={20} />
          <h3 className="text-lg font-bold text-slate-100">Smart Triggers</h3>
        </div>
        
        <Dialog open={isModalOpen} onOpenChange={handleOpenChange}>
          <DialogTrigger>
            <Button size="sm" className="bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600/30 border border-cyan-500/30">
              <Plus size={16} className="mr-1" />
              Thêm mới
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 sm:max-w-106.25">
            <DialogHeader>
              <DialogTitle>{editingTrigger ? "Chỉnh sửa quy luật" : "Thiết lập quy luật mới"}</DialogTitle>
              <DialogDescription className="text-slate-400">
                Khi thông số đạt ngưỡng, hệ thống sẽ tự động gửi lệnh điều khiển tới Home Assistant.
              </DialogDescription>
            </DialogHeader>
            <TriggerForm 
              initialData={editingTrigger} 
              onSuccess={() => setIsModalOpen(false)} 
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-3">
        {filteredTriggers.length === 0 ? (
          <div className="p-8 border-2 border-dashed border-slate-800 rounded-lg text-center">
            <p className="text-sm text-slate-500">Chưa có quy luật nào được thiết lập.</p>
          </div>
        ) : (
          filteredTriggers.map((trigger) => (
            <TriggerCard 
              key={trigger.id} 
              trigger={trigger} 
              onEdit={handleEdit} 
            />
          ))
        )}
      </div>
    </div>
  );
}
