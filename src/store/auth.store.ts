import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  isAuthenticated: boolean;
  user: Record<string, unknown> | null; // Có thể định nghĩa User Interface riêng sau
  login: (userData: Record<string, unknown>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: (userData) => {
        set({
          isAuthenticated: true,
          user: userData,
        });
      },
      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
        });
      },
    }),
    {
      name: 'auth-storage', // Lưu thông tin người dùng ở localstorage (chỉ lưu profile, token lưu ở cookie rồi)
    }
  )
);
