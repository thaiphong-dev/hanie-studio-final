import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/stores/authStore';
import { useMe } from '@/hooks/useMe';

interface AuthRedirectProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export default function AuthRedirect({ 
  children, 
  redirectTo = '/me' 
}: AuthRedirectProps) {
  const router = useRouter();
  const { accessToken } = useAuth();
  const { isLoading, data: userData } = useMe();

  useEffect(() => {
    if (!isLoading && accessToken && userData) {
      // User is authenticated, redirect them away from auth pages
      router.push(redirectTo);
    }
  }, [accessToken, isLoading, userData, router, redirectTo]);

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-accent"></div>
      </div>
    );
  }

  // If user is authenticated, don't render children (will redirect)
  if (accessToken && userData) {
    return null;
  }

  // Render children if user is not authenticated
  return <>{children}</>;
} 