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

    // Call the updated stored procedure
    const { data, error } = await supabase.rpc('create_appointment_fixed', {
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
    const { date, include_inactive } = req.query;
    const targetDate = date ? new Date(date as string).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
    const includeInactive = include_inactive === 'true';

    // Get slots based on include_inactive parameter
    const { data, error } = includeInactive 
      ? await supabase.rpc('get_all_slots_for_date', { target_date: targetDate })
      : await supabase.rpc('get_available_slots', { target_date: targetDate });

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

// src/pages/api/booking/slots/validate/index.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { slot_id } = req.body;

    if (!slot_id) {
      return sendApiResponse(res, apiResponses.badRequest("Slot ID is required"));
    }

    // Validate slot
    const { data, error } = await supabase.rpc('validate_slot_for_booking', {
      p_slot_id: slot_id
    });

    if (error) {
      console.error('Slot validation error:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: data[0], // Return first (and only) result
      message: "Slot validation completed"
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
}

// src/pages/api/booking/slots/toggle/index.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { start_date, end_date, is_active, working_session_ids, slot_ids } = req.body;

    let result;
    let error;

    if (slot_ids && Array.isArray(slot_ids)) {
      // Toggle specific slots by ID
      const functionName = is_active ? 'enable_specific_slots' : 'disable_specific_slots';
      const { data, error: funcError } = await supabase.rpc(functionName, {
        p_slot_ids: slot_ids
      });
      result = data;
      error = funcError;
    } else if (start_date && end_date) {
      // Toggle slots by date range
      const { data, error: funcError } = await supabase.rpc('toggle_slots_status', {
        p_start_date: start_date,
        p_end_date: end_date,
        p_is_active: is_active,
        p_working_session_ids: working_session_ids || null
      });
      result = data;
      error = funcError;
    } else {
      return sendApiResponse(res, apiResponses.badRequest("Either slot_ids or start_date/end_date is required"));
    }

    if (error) {
      console.error('Slot toggle error:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: { updated_count: result },
      message: `Successfully ${is_active ? 'enabled' : 'disabled'} ${result} slots`
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
}

// src/pages/api/booking/slots/create/index.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { start_date, create_next_quarter } = req.body;

    let result;
    let error;

    if (create_next_quarter) {
      // Create slots for next quarter
      const { data, error: funcError } = await supabase.rpc('create_next_quarter_slots');
      result = data;
      error = funcError;
    } else if (start_date) {
      // Create slots for specific date range (3 months from start_date)
      const { data, error: funcError } = await supabase.rpc('create_quarterly_appointment_slots', {
        start_date: start_date
      });
      result = data;
      error = funcError;
    } else {
      return sendApiResponse(res, apiResponses.badRequest("Either create_next_quarter or start_date is required"));
    }

    if (error) {
      console.error('Slot creation error:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: { created_count: result },
      message: `Successfully created ${result} slots`
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
}

// src/pages/api/booking/slots/statistics/index.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { start_date, end_date } = req.query;
    const startDate = start_date ? new Date(start_date as string).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
    const endDate = end_date ? new Date(end_date as string).toISOString().split('T')[0] : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    // Get slot statistics
    const { data, error } = await supabase.rpc('get_slot_statistics', {
      start_date: startDate,
      end_date: endDate
    });

    if (error) {
      console.error('Statistics error:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: data[0], // Return first (and only) result
      message: "Slot statistics retrieved successfully"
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

    // Call the updated cancel appointment function
    const { data, error } = await supabase.rpc('cancel_appointment_fixed', {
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

    // Get user's appointments with updated function
    const { data, error } = await supabase.rpc('get_user_appointments_fixed', {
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

// src/pages/api/booking/appointment-details/index.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { appointment_id } = req.query;

    if (!appointment_id) {
      return sendApiResponse(res, apiResponses.badRequest("Appointment ID is required"));
    }

    // Get appointment details with updated function
    const { data, error } = await supabase.rpc('get_appointment_details_fixed', {
      p_appointment_id: appointment_id as string
    });

    if (error) {
      console.error('Error fetching appointment details:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: data,
      message: "Appointment details retrieved successfully"
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
} 