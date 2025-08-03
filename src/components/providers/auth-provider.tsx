import { useEffect } from 'react';
import { useAuth } from '@/stores/authStore';
import { useRefreshToken } from '@/hooks/useAuth';

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { isAuthenticated, accessToken, initializeAuth } = useAuth();
  const { mutate: refreshToken } = useRefreshToken();

  useEffect(() => {
    // Initialize auth state from localStorage
    initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    // If user is authenticated but no access token, try to refresh
    if (isAuthenticated && !accessToken) {
      refreshToken();
    }
  }, [isAuthenticated, accessToken, refreshToken]);

  return <>{children}</>;
} 