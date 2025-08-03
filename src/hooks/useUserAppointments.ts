import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/stores/authStore';

interface UserAppointment {
  appointment_id: string;
  status_id: number;
  status_name: string;
  slot_time: string;
  category_name: {
    en: string;
    vi: string;
  };
  slot_status: string;
  created_at: string;
}

export const useUserAppointments = () => {
  const { user } = useAuth();

  const {
    data: appointments,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['user-appointments', user?.id],
    queryFn: async (): Promise<UserAppointment[]> => {
      if (!user?.id) throw new Error('User not authenticated');
      
      const response = await fetch(`/api/user/appointments?user_id=${user.id}`);
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || 'Failed to fetch appointments');
      }
      
      return result.data || [];
    },
    enabled: !!user?.id,
  });

  // Filter appointments by status
  const upcomingAppointments = appointments?.filter(app => 
    ['pending', 'confirmed'].includes(app.status_name.toLowerCase())
  ) || [];

  const pastAppointments = appointments?.filter(app => 
    ['completed', 'cancelled'].includes(app.status_name.toLowerCase())
  ) || [];

  return {
    appointments,
    upcomingAppointments,
    pastAppointments,
    isLoading,
    error,
    refetch,
  };
}; 