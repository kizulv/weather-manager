import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  haUrl: string;
  haToken: string;
  updateHaConfig: (url: string, token: string) => void;
  clearConfig: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      haUrl: process.env.NEXT_PUBLIC_HA_URL || '',
      haToken: process.env.NEXT_PUBLIC_HA_TOKEN || '',
      updateHaConfig: (url, token) => {
        set({
          haUrl: url,
          haToken: token,
        });
      },
      clearConfig: () => {
        set({
          haUrl: '',
          haToken: '',
        });
      },
    }),
    {
      name: 'weather-ha-settings', // Tên key lưu trong localStorage
    }
  )
);
