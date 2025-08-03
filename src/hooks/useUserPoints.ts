import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/stores/authStore';

interface PointHistory {
  id: string;
  user_id: string;
  change_amount: number;
  reason: string;
  created_at: string;
}

export const useUserPoints = () => {
  const { user } = useAuth();

  const {
    data: pointsHistory,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['user-points', user?.id],
    queryFn: async (): Promise<PointHistory[]> => {
      if (!user?.id) throw new Error('User not authenticated');
      
      const response = await fetch(`/api/user/points?user_id=${user.id}`);
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || 'Failed to fetch points history');
      }
      
      return result.data || [];
    },
    enabled: !!user?.id,
  });

  return {
    pointsHistory,
    isLoading,
    error,
    refetch,
  };
}; 