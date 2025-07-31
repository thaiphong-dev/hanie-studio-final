import { useMutation, useQueryClient } from '@tanstack/react-query';
import  axiosClient  from '@/lib/axiosClient';
import { Slot } from './useSlots';

export interface BookingDetail {
  category_id: string;
  slot_id: string;
}

export interface CreateBookingRequest {
  user_id: string;
  booking_group_id?: string;
  details: BookingDetail[];
}

export interface CreateBookingResponse {
  appointment_id: string;
  message: string;
}

export const useCreateBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateBookingRequest): Promise<CreateBookingResponse> => {
      const response = await axiosClient.post('/api/booking/create', data);
      return response.data.data;
    },
    onSuccess: () => {
      // Invalidate and refetch slots to update availability
      queryClient.invalidateQueries({ queryKey: ['slots'] });
      queryClient.invalidateQueries({ queryKey: ['user-appointments'] });
    },
    onError: (error: any) => {
      console.error('Booking creation error:', error);
    }
  });
};

// Helper function to convert slots to booking details
export const convertSlotsToBookingDetails = (
  slots: Slot[], 
  categoryId: string
): BookingDetail[] => {
  return slots.map(slot => ({
    category_id: categoryId,
    slot_id: slot.slot_id
  }));
};

// Hook để validate slot trước khi booking
export const useValidateSlot = () => {
  return useMutation({
    mutationFn: async (slotId: string) => {
      const response = await axiosClient.get(`/api/booking/slots/validate?slot_id=${slotId}`);
      return response.data.data;
    }
  });
}; 