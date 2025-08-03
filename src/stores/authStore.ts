import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, AuthState } from "@/types/auth";

interface AuthStore extends AuthState {
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  clearUser: () => void;
  initializeAuth: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isLoading: false,
      
      setUser: (user) => set({ 
        user, 
        isAuthenticated: !!user 
      }),
      
      setAccessToken: (token) => set({ accessToken: token }),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      clearUser: () => set({ 
        user: null, 
        accessToken: null, 
        isAuthenticated: false,
        isLoading: false
      }),
      
      initializeAuth: () => {
        const state = get();
        if (state.user && state.accessToken) {
          set({ isAuthenticated: true });
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.initializeAuth();
        }
      },
    }
  )
);

// Selectors for better performance
export const useAuth = () => useAuthStore();
export const useUser = () => useAuthStore((state) => state.user);
export const useIsAuthenticated = () => useAuthStore((state) => state.isAuthenticated);
export const useAccessToken = () => useAuthStore((state) => state.accessToken);
export const useAuthLoading = () => useAuthStore((state) => state.isLoading);
