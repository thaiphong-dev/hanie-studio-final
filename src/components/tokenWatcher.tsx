'use client';

import { useEffect } from 'react';
import { useAccessToken } from '@/stores/authStore';
import { useRefreshToken } from '@/hooks/useAuth';

export function AuthWatcher() {
  const accessToken = useAccessToken();
  const { mutateAsync: refreshToken } = useRefreshToken();

  useEffect(() => {
    if (!accessToken) return;

    // Refresh token every 14 minutes (before 15min expiry)
    const refreshInterval = setInterval(async () => {
      try {
        await refreshToken();
        console.log('Token refreshed successfully');
      } catch (error) {
        console.error('Auto refresh token failed:', error);
        // Handle token refresh failure (e.g., redirect to login)
      }
    }, 14 * 60 * 1000); // 14 minutes

    return () => clearInterval(refreshInterval);
  }, [accessToken, refreshToken]);

  return null;
}
