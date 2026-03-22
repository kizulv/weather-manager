import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Trigger } from '@/types/trigger';

interface TriggerState {
  triggers: Trigger[];
  addTrigger: (trigger: Omit<Trigger, 'id'>) => void;
  updateTrigger: (id: string, updates: Partial<Trigger>) => void;
  deleteTrigger: (id: string) => void;
  toggleTrigger: (id: string) => void;
}

export const useTriggerStore = create<TriggerState>()(
  persist(
    (set) => ({
      triggers: [],
      addTrigger: (triggerData) => {
        const newTrigger: Trigger = {
          ...triggerData,
          id: Math.random().toString(36).substring(2, 9),
        };
        set((state) => ({ triggers: [...state.triggers, newTrigger] }));
      },
      updateTrigger: (id, updates) => {
        set((state) => ({
          triggers: state.triggers.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        }));
      },
      deleteTrigger: (id) => {
        set((state) => ({
          triggers: state.triggers.filter((t) => t.id !== id),
        }));
      },
      toggleTrigger: (id) => {
        set((state) => ({
          triggers: state.triggers.map((t) =>
            t.id === id ? { ...t, isEnabled: !t.isEnabled } : t
          ),
        }));
      },
    }),
    {
      name: 'weather-triggers-storage',
    }
  )
);
