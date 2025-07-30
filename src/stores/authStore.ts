// hooks/useAuth.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  avatar?: string;
  fullName?: string;
  phone?: string;
  role?: string;
  address?: string;
  avatarUrl?: string;
  isActive?: boolean;
  points?: number;
  createdAt?: Date;
}
interface AuthState {
  user: User | null;
  accessToken: string | null;
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
  clearUser: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      setUser: (user) => set({ user }),
      setAccessToken: (token) => set({ accessToken: token }),
      clearUser: () => set({ user: null, accessToken: null }),
    }),
    {
      name: "auth-storage", // tên key lưu trong localStorage
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
      }),
    }
  )
);
