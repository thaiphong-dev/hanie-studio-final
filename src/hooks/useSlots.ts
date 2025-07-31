import { useQuery } from '@tanstack/react-query';
import  axiosClient  from '@/lib/axiosClient';

export interface Slot {
  slot_id: string;
  slot_time: string;
  working_session_id: string;
  booked_slots: number;
  max_bookings: number;
  available_slots: number;
  is_active: boolean;
  formatted_time: string;
  date: string;
}

export interface SlotsResponse {
  slots: Slot[];
  date: string;
  total_slots: number;
  available_slots: number;
}

interface UseSlotsOptions {
  date?: Date;
  includeInactive?: boolean;
  enabled?: boolean;
}

export const useSlots = ({ 
  date = new Date(), 
  includeInactive = false, 
  enabled = true 
}: UseSlotsOptions = {}) => {
  return useQuery({
    queryKey: ['slots', date.toISOString().split('T')[0], includeInactive],
    queryFn: async (): Promise<SlotsResponse> => {
      const params = new URLSearchParams({
        date: date.toISOString().split('T')[0],
        include_inactive: includeInactive.toString()
      });

      const response = await axiosClient.get(`/api/booking/slots?${params}`);
      return response.data.data;
    },
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

// Hook để lấy slots cho một khoảng thời gian
export const useSlotsRange = (startDate: Date, endDate: Date) => {
  return useQuery({
    queryKey: ['slots-range', startDate.toISOString(), endDate.toISOString()],
    queryFn: async (): Promise<SlotsResponse[]> => {
      const promises = [];
      const currentDate = new Date(startDate);
      
      while (currentDate <= endDate) {
        const params = new URLSearchParams({
          date: currentDate.toISOString().split('T')[0],
          include_inactive: 'false'
        });
        
        promises.push(
          axiosClient.get(`/api/booking/slots?${params}`)
            .then(response => response.data.data)
        );
        
        currentDate.setDate(currentDate.getDate() + 1);
      }
      
      return Promise.all(promises);
    },
    enabled: startDate <= endDate,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}; 