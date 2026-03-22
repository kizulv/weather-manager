"use client";

import { Trigger } from "@/types/trigger";
import { useTriggerStore } from "@/store/trigger.store";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Edit2, Play, AlertTriangle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { vi } from "date-fns/locale";

interface TriggerCardProps {
  trigger: Trigger;
  onEdit?: (trigger: Trigger) => void;
}

export function TriggerCard({ trigger, onEdit }: TriggerCardProps) {
  const { toggleTrigger, deleteTrigger } = useTriggerStore();

  const getConditionLabel = () => {
    const labels: Record<string, string> = {
      temperature: "Nhiệt độ",
      humidity: "Độ ẩm",
      light: "Ánh sáng",
      isRaining: "Trạng thái mưa"
    };
    return `${labels[trigger.condition.type]} ${trigger.condition.operator} ${trigger.condition.value}${trigger.condition.type === 'temperature' ? '°C' : '%'}`;
  };

  const getActionLabel = () => {
    return `${trigger.action.service === 'turn_on' ? 'Bật' : 'Tắt'} ${trigger.action.entityId}`;
  };

  return (
    <Card className={`border-slate-800 bg-slate-900/50 hover:bg-slate-900 transition-colors ${!trigger.isEnabled ? 'opacity-60' : ''}`}>
      <CardContent className="p-4 flex items-center justify-between gap-4">
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-slate-100">{trigger.name}</h4>
            {!trigger.isEnabled && <span className="text-[10px] px-1.5 py-0.5 bg-slate-800 text-slate-500 rounded uppercase font-bold">Tắt</span>}
          </div>
          
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <AlertTriangle size={12} className="text-amber-500" />
              {getConditionLabel()}
            </span>
            <span className="flex items-center gap-1">
              <Play size={12} className="text-cyan-500" />
              {getActionLabel()}
            </span>
          </div>

          {trigger.lastTriggeredAt && (
            <p className="text-[10px] text-slate-500 italic">
              Kích hoạt lần cuối: {formatDistanceToNow(new Date(trigger.lastTriggeredAt), { addSuffix: true, locale: vi })}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Switch 
            checked={trigger.isEnabled} 
            onCheckedChange={() => toggleTrigger(trigger.id)} 
          />
          <div className="flex border-l border-slate-800 ml-2 pl-2 gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white" onClick={() => onEdit?.(trigger)}>
              <Edit2 size={14} />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-rose-500/70 hover:text-rose-400 hover:bg-rose-500/10" onClick={() => deleteTrigger(trigger.id)}>
              <Trash2 size={14} />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
