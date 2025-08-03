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

    // Get user points history using stored procedure
    const { data, error } = await supabase.rpc('get_customer_point_history', {
      p_user_id: user_id as string
    });

    if (error) {
      console.error('Error fetching user points history:', error);
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: data || [],
      message: "User points history retrieved successfully"
    });
  } catch (error: any) {
    console.error('Unexpected error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
} 