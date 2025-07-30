import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { categoryCode } = req.query;

    const { data, error } = await supabase.rpc("get_services", {
      p_category_code: categoryCode ? String(categoryCode) : null,
    });

    if (error) {
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: data,
      message: "Services retrieved successfully"
    });
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : "Internal Error";
    return sendApiResponse(res, apiResponses.serverError(errorMessage));
  }
} 