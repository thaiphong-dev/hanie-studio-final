import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/stores/authStore';

interface UserVoucher {
  id: string;
  code: string;
  description: string;
  discount_amount: number;
  discount_percent: number;
  min_spend: number;
  valid_from: string;
  valid_to: string;
  is_active: boolean;
  is_used: boolean;
  assigned_at: string;
  used_at: string | null;
}

export const useUserVouchers = (status: 'active' | 'used' | 'expired' = 'active') => {
  const { user } = useAuth();

  const {
    data: vouchers,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['user-vouchers', user?.id, status],
    queryFn: async (): Promise<UserVoucher[]> => {
      if (!user?.id) throw new Error('User not authenticated');
      
      const response = await fetch(`/api/user/vouchers?user_id=${user.id}&status=${status}`);
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || 'Failed to fetch vouchers');
      }
      
      return result.data || [];
    },
    enabled: !!user?.id,
  });

  return {
    vouchers,
    isLoading,
    error,
    refetch,
  };
}; 