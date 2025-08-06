'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';

export function AuthWatcher() {
  const { initializeAuth } = useAuthStore();

  useEffect(() => {
    // Initialize auth state when component mounts
    initializeAuth();
  }, [initializeAuth]);

  return null; // This component doesn't render anything
}
