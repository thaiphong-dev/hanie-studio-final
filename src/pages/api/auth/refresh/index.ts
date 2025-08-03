import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { jwtSign, generateRefreshToken, serializeRefreshTokenCookie } from "@/utils/jwt";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const refreshToken = req.cookies.refresh_token;
    
    if (!refreshToken) {
      return sendApiResponse(res, apiResponses.unauthorized("No refresh token provided"));
    }

    // Validate refresh token using stored procedure
    const { data: userData, error: userError } = await supabase.rpc("get_user_by_refresh_token", {
      p_refresh_token: refreshToken
    });
    
    if (userError || !userData || userData.length === 0) {
      return sendApiResponse(res, apiResponses.unauthorized("Invalid or expired refresh token"));
    }

    const user = userData[0];

    // Check if user is still active
    if (!user.is_active) {
      return sendApiResponse(res, apiResponses.unauthorized("Account is deactivated"));
    }

    // Generate new tokens
    const newAccessToken = jwtSign({ 
      sub: user.id,
      role: user.role
    }, "15m");
    
    const newRefreshToken = generateRefreshToken();

    // Revoke old refresh token using stored procedure
    await supabase.rpc("delete_refresh_token", { 
      p_token: refreshToken 
    });

    // Save new refresh token using stored procedure
    const { error: insertError } = await supabase.rpc("insert_refresh_token", {
      p_user_id: user.id,
      p_token: newRefreshToken,
      p_expire: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    });

    if (insertError) {
      console.error('Token save error:', insertError);
      return sendApiResponse(res, apiResponses.serverError("Failed to refresh session"));
    }

    // Set new refresh token cookie
    res.setHeader('Set-Cookie', serializeRefreshTokenCookie(newRefreshToken));

    return sendApiResponse(res, {
      success: true,
      data: { 
        accessToken: newAccessToken,
        user: {
          id: user.id,
          phone: user.phone,
          role: user.role,
          is_active: user.is_active,
          points: user.points || 0
        }
      },
      message: "Token refreshed successfully"
    });
  } catch (error) {
    console.error('Refresh token error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
} 