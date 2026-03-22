export type TriggerConditionType = 'temperature' | 'humidity' | 'light' | 'isRaining';
export type TriggerOperator = '>' | '<' | '==' | '>=' | '<=';

export interface TriggerAction {
  domain: string;
  service: string;
  entityId: string;
  data?: Record<string, unknown>;
}

export interface TriggerCondition {
  type: TriggerConditionType;
  operator: TriggerOperator;
  value: number | boolean;
}

export interface Trigger {
  id: string;
  name: string;
  deviceId: string; // Thiết bị dùng để so khớp dữ liệu
  condition: TriggerCondition;
  action: TriggerAction;
  isEnabled: boolean;
  lastTriggeredAt?: string;
}
