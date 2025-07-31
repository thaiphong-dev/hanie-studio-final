// src/pages/api/booking/create/index.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { user_id, booking_group_id, details } = req.body;

    // Validate input
    if (!user_id) {
      return sendApiResponse(res, apiResponses.badRequest("User ID is required"));
    }

    if (!details || !Array.isArray(details) || details.length === 0) {
      return sendApiResponse(res, apiResponses.badRequest("At least one service detail is required"));
    }

    // Validate each detail
    for (const detail of details) {
      if (!detail.slot_id || !detail.category_id) {
        return sendApiResponse(res, apiResponses.badRequest("Each detail must have slot_id and category_id"));
      }
    }

    // Call the new stored procedure
    const { data, error } = await supabase.rpc('create_appointment', {
      p_user_id: user_id,
      p_booking_group_id: booking_group_id || null,
      p_details: details
    });

    if (error) {
      console.error('Booking creation error:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: { appointment_id: data },
      message: "Appointment created successfully"
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
}

// src/pages/api/booking/slots/index.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { date } = req.query;
    const targetDate = date ? new Date(date as string).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];

    // Get available slots for the target date
    const { data, error } = await supabase.rpc('get_available_slots', {
      target_date: targetDate
    });

    if (error) {
      console.error('Error fetching slots:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: data,
      message: "Slots retrieved successfully"
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
}

// src/pages/api/booking/cancel/index.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { appointment_id } = req.body;

    if (!appointment_id) {
      return sendApiResponse(res, apiResponses.badRequest("Appointment ID is required"));
    }

    // Call the cancel appointment function
    const { data, error } = await supabase.rpc('cancel_appointment', {
      p_appointment_id: appointment_id
    });

    if (error) {
      console.error('Cancellation error:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: { cancelled: data },
      message: "Appointment cancelled successfully"
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
}

// src/pages/api/booking/user-appointments/index.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { user_id } = req.query;

    if (!user_id) {
      return sendApiResponse(res, apiResponses.badRequest("User ID is required"));
    }

    // Get user's appointments
    const { data, error } = await supabase.rpc('get_user_appointments', {
      p_user_id: user_id as string
    });

    if (error) {
      console.error('Error fetching user appointments:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: data,
      message: "User appointments retrieved successfully"
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
}

// src/pages/api/booking/create-slots/index.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { date, days_ahead } = req.body;

    if (date) {
      // Create slots for specific date
      const { error } = await supabase.rpc('create_daily_appointment_slots', {
        target_date: date
      });

      if (error) {
        console.error('Error creating slots for date:', error);
        return sendApiResponse(res, apiResponses.serverError(error.message));
      }
    } else if (days_ahead) {
      // Create slots for next N days
      const { error } = await supabase.rpc('create_future_appointment_slots', {
        days_ahead: days_ahead
      });

      if (error) {
        console.error('Error creating future slots:', error);
        return sendApiResponse(res, apiResponses.serverError(error.message));
      }
    } else {
      // Create slots for tomorrow by default
      const { error } = await supabase.rpc('create_daily_appointment_slots', {
        target_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });

      if (error) {
        console.error('Error creating tomorrow slots:', error);
        return sendApiResponse(res, apiResponses.serverError(error.message));
      }
    }

    return sendApiResponse(res, {
      success: true,
      data: { created: true },
      message: "Slots created successfully"
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
} 