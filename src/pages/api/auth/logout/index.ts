import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";
import { clearRefreshTokenCookie } from "@/utils/jwt";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    console.log('🚪 Logout attempt');
    console.log('🍪 All cookies:', req.cookies);
    
    const refreshToken = req.cookies.refresh_token;
    console.log('🔑 Refresh token from cookie:', refreshToken ? 'PRESENT' : 'MISSING');

    if (!refreshToken) {
      console.log('⚠️ No refresh token found, clearing cookie anyway');
      // Even if no refresh token, we should still clear the cookie
      res.setHeader('Set-Cookie', clearRefreshTokenCookie());
      return sendApiResponse(res, {
        success: true,
        message: "Logged out successfully"
      });
    }

    // Revoke refresh token in database using stored procedure
    console.log('🗑️ Revoking refresh token in database...');
    try {
      await supabase.rpc("delete_refresh_token", { 
        p_token: refreshToken 
      });
      console.log('✅ Refresh token revoked successfully');
    } catch (dbError) {
      console.warn('⚠️ Database error during token revocation:', dbError);
      // Continue with logout even if database operation fails
    }

    // Clear refresh token cookie
    console.log('🍪 Clearing refresh token cookie...');
    res.setHeader('Set-Cookie', clearRefreshTokenCookie());
    console.log('✅ Cookie cleared');

    return sendApiResponse(res, {
      success: true,
      message: "Logged out successfully"
    });
  } catch (error) {
    console.error('❌ Logout error:', error);
    
    // Even if there's an error, we should clear the cookie
    res.setHeader('Set-Cookie', clearRefreshTokenCookie());
    
    return sendApiResponse(res, {
      success: true,
      message: "Logged out successfully"
    });
  }
} 