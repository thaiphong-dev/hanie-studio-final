import type { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '@/lib/supabaseClient';
import { sendApiResponse } from '@/lib/apiResponse';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, {
      success: false,
      data: null,
      error: 'Method not allowed',
      message: 'Method not allowed',
      status: 405
    });
  }

  try {
    const { date, include_inactive } = req.query;
    
    // Default to today if no date provided
    const targetDate = date ? new Date(date as string) : new Date();
    const includeInactive = include_inactive === 'true';

    // Call the appropriate function based on include_inactive parameter
    const functionName = includeInactive ? 'get_all_slots_for_date' : 'get_available_slots';
    
    const { data, error } = await supabase.rpc(functionName, {
      target_date: targetDate.toISOString().split('T')[0] // Format as YYYY-MM-DD
    });

    if (error) {
      console.error('Error fetching slots:', error);
      return sendApiResponse(res, {
        success: false,
        data: null,
        error: error.message,
        message: 'Failed to fetch slots',
        status: 500
      });
    }

    // Transform the data to include formatted time
    const transformedSlots = data?.map((slot: any) => ({
      ...slot,
      formatted_time: new Date(slot.slot_time).toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit'
      }),
      date: new Date(slot.slot_time).toLocaleDateString('vi-VN')
    })) || [];

    return sendApiResponse(res, {
      success: true,
      data: {
        slots: transformedSlots,
        date: targetDate.toISOString().split('T')[0],
        total_slots: transformedSlots.length,
        available_slots: transformedSlots.filter((slot: any) => slot.is_active && slot.booked_slots < slot.max_bookings).length
      },
      error: null,
      message: 'Slots fetched successfully',
      status: 200
    });

  } catch (error) {
    console.error('Error in slots API:', error);
    return sendApiResponse(res, {
      success: false,
      data: null,
      error: 'Failed to fetch slots',
      message: 'Failed to fetch slots',
      status: 500
    });
  }
} 