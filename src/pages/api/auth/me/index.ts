import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { jwtVerify } from "@/utils/jwt";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];

    if (!token) {
      return sendApiResponse(res, apiResponses.unauthorized("No token provided"));
    }
    
    // Verify JWT token
    let decoded;
    try {
      decoded = jwtVerify(token);
    } catch {
      return sendApiResponse(res, apiResponses.unauthorized("Invalid or expired token"));
    }

    // Get user profile using stored procedure
    const { data, error } = await supabase.rpc("get_customer_profile", {
      p_user_id: decoded.sub,
    });
    
    if (error) {
      console.error('Database error:', error);
      return sendApiResponse(res, apiResponses.serverError("Failed to fetch user profile"));
    }

    if (!data || data.length === 0) {
      return sendApiResponse(res, apiResponses.notFound("User not found"));
    }

    // Format response
    const userProfile = {
      id: data[0].id,
      phone: data[0].phone,
      role: data[0].role,
      is_active: data[0].is_active,
      points: data[0].points || 0,
      created_at: data[0].created_at,
      full_name: data[0].full_name || null,
      address: data[0].address || null,
      avatar_url: data[0].avatar_url || null
    };

    return sendApiResponse(res, {
      success: true,
      data: userProfile,
      message: "User profile retrieved successfully"
    });
  } catch (error) {
    console.error('Me API error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
} 