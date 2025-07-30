import type { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '@/lib/supabaseClient';
import { sendApiResponse } from '@/lib/apiResponse';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, {
      success: false,
      data: null,
      error: 'Method not allowed',
      message: 'Method not allowed',
      status: 405
    });
  }

  try {
    const { user_id, booking_group_id, details } = req.body;

    // Validate required fields
    if (!user_id || !details || !Array.isArray(details) || details.length === 0) {
      return sendApiResponse(res, {
        success: false,
        data: null,
        error: 'Missing required fields: user_id and details array',
        message: 'Missing required fields: user_id and details array',
        status: 400
      });
    }

    // Validate each detail has required fields
    for (const detail of details) {
      if (!detail.category_id || !detail.slot_id) {
        return sendApiResponse(res, {
          success: false,
          data: null,
          error: 'Each detail must have category_id and slot_id',
          message: 'Each detail must have category_id and slot_id',
          status: 400
        });
      }
    }

    // Call the stored procedure
    const { data, error } = await supabase.rpc('create_appointment_fixed', {
      p_user_id: user_id,
      p_booking_group_id: booking_group_id,
      p_details: details
    });

    if (error) {
      console.error('Stored procedure error:', error);
      return sendApiResponse(res, {
        success: false,
        data: null,
        error: error.message,
        message: error.message,
        status: 500
      });
    }

    // Return success with appointment ID
    return sendApiResponse(res, {
      success: true,
      data: {
        appointment_id: data,
        message: 'Booking created successfully'
      },
      error: null,
      message: 'Booking created successfully',
      status: 200
    });

  } catch (error) {
    console.error('Booking creation error:', error);
    return sendApiResponse(res, {
      success: false,
      data: null,
      error: 'Failed to create booking',
      message: 'Failed to create booking',
      status: 500
    });
  }
} 