import { Trigger, TriggerCondition } from '@/types/trigger';
import { WeatherData } from '@/types/weather';
import { haService } from '@/services/ha.service';
import { useSettingsStore } from '@/store/settings.store';
import { useTriggerStore } from '@/store/trigger.store';

/**
 * Kiểm tra xem một điều kiện thời tiết có thỏa mãn hay không
 */
export function evaluateCondition(condition: TriggerCondition, data: WeatherData): boolean {
  const { type, operator, value } = condition;
  const actualValue = data[type as keyof WeatherData];

  if (actualValue === undefined) return false;

  switch (operator) {
    case '>': return Number(actualValue) > Number(value);
    case '<': return Number(actualValue) < Number(value);
    case '==': return actualValue === value;
    case '>=': return Number(actualValue) >= Number(value);
    case '<=': return Number(actualValue) <= Number(value);
    default: return false;
  }
}

/**
 * Xử lý việc kiểm tra tất cả triggers dựa trên dữ liệu thời tiết mới nhất
 */
export async function runTriggerLogic(weatherData: WeatherData[]) {
  const { triggers, updateTrigger } = useTriggerStore.getState();
  const { haUrl, haToken } = useSettingsStore.getState();

  if (!haUrl || !haToken) return;

  for (const trigger of triggers) {
    if (!trigger.isEnabled) continue;

    const dataFromDevice = weatherData.find(d => d.deviceId === trigger.deviceId);
    if (!dataFromDevice) continue;

    const isSatisfied = evaluateCondition(trigger.condition, dataFromDevice);

    if (isSatisfied) {
      // Tránh lặp lại trigger quá nhanh (ví dụ: chỉ chạy 1 lần mỗi 10 phút nếu điều kiện vẫn thỏa mãn)
      const lastTriggered = trigger.lastTriggeredAt ? new Date(trigger.lastTriggeredAt).getTime() : 0;
      const now = Date.now();
      const tenMinutes = 10 * 60 * 1000;

      if (now - lastTriggered > tenMinutes) {
        console.log(`[Logic Engine] Kích hoạt Trigger: ${trigger.name}`);
        
        // Gọi Service sang Home Assistant
        const res = await haService.callService(
          haUrl,
          haToken,
          trigger.action.domain,
          trigger.action.service,
          trigger.action.entityId,
          trigger.action.data
        );

        if (res.success) {
          updateTrigger(trigger.id, { lastTriggeredAt: new Date().toISOString() });
        }
      }
    }
  }
}
