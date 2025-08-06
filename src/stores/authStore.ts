import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, AuthState } from "@/types/auth";

interface AuthStore extends AuthState {
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  clearUser: () => void;
  initializeAuth: () => void;
  login: (user: User, accessToken: string) => void;
  setRehydrated: (rehydrated: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isLoading: false,
      isRehydrated: false, // Track if store has been rehydrated from localStorage
      
      setUser: (user) => set({ 
        user, 
        isAuthenticated: !!user 
      }),
      
      setAccessToken: (token) => set({ accessToken: token }),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      setRehydrated: (rehydrated) => set({ isRehydrated: rehydrated }),
      
      clearUser: () => set({ 
        user: null, 
        accessToken: null, 
        isAuthenticated: false,
        isLoading: false
      }),
      
      login: (user, accessToken) => set({
        user,
        accessToken,
        isAuthenticated: true,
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
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Ensure isAuthenticated is set correctly after rehydration
          if (state.user && state.accessToken) {
            state.isAuthenticated = true;
          } else {
            state.isAuthenticated = false;
          }
          // Mark as rehydrated
          state.isRehydrated = true;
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
export const useIsRehydrated = () => useAuthStore((state) => state.isRehydrated);
