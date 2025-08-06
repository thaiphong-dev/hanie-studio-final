import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/stores/authStore';
import { AdminChatInterface } from '@/components/admin/chat-interface';
import { AdminLayout } from '@/components/admin/admin-layout';
import { motion } from 'framer-motion';

export default function AdminChatPage() {
  const { isAuthenticated, accessToken, user, isRehydrated } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdminAccess = () => {
      // Wait for auth state to be rehydrated from localStorage
      if (!isRehydrated) {
        return; // Still rehydrating, don't do anything yet
      }

      if (!isAuthenticated || !accessToken) {
        router.push('/login');
        return;
      }

      // Check if user has admin role from Zustand state
      if (user?.role === 'admin') {
        setIsAdmin(true);
      } else {
        router.push('/404');
      }
      
      setIsLoading(false);
    };

    checkAdminAccess();
  }, [isAuthenticated, accessToken, user, router, isRehydrated]);

  // Show loading while auth is being rehydrated
  if (!isRehydrated || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-foreground">
            {!isRehydrated ? 'Loading authentication...' : 'Checking access...'}
          </p>
        </motion.div>
      </div>
    );
  }

  if (!isAdmin) {
    return null; // Will redirect to 404
  }

  return (
    <AdminLayout currentPage="chat">
      <AdminChatInterface />
    </AdminLayout>
  );
}
