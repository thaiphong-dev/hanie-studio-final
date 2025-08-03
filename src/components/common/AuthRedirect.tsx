import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/stores/authStore';

interface AuthRedirectProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export default function AuthRedirect({ 
  children, 
  redirectTo = '/' 
}: AuthRedirectProps) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      // If user is authenticated, redirect to specified page or home
      router.push(redirectTo);
    }
  }, [isAuthenticated, router, redirectTo]);

  // Show loading while checking authentication
  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang chuyển hướng...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
} 