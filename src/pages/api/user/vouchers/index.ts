import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { user_id, status = 'active' } = req.query;

    if (!user_id) {
      return sendApiResponse(res, apiResponses.badRequest("User ID is required"));
    }

    // Get user vouchers using stored procedure
    const { data, error } = await supabase.rpc('get_user_vouchers', {
      p_user_id: user_id as string,
      p_status: status as string
    });

    if (error) {
      console.error('Error fetching user vouchers:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: data || [],
      message: "User vouchers retrieved successfully"
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
} 