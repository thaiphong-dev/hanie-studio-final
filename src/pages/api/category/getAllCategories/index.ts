import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { data, error } = await supabase.rpc("get_all_categories");
    
    if (error) {
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    // Add cache control headers to prevent 304 responses during testing
    return sendApiResponse(res, {
      success: true,
      data: data,
      message: "Categories retrieved successfully",
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : "Internal Error";
    return sendApiResponse(res, apiResponses.serverError(errorMessage));
  }
} 