import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { jwtSign } from "@/utils/jwt";
import { supabase } from "@/lib/supabaseClient";
import bcrypt from "bcryptjs";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      return sendApiResponse(res, apiResponses.badRequest("Phone and password are required"));
    }

    const { data, error } = await supabase.rpc("login_user", {
      p_phone: phone,
    });
    
    if (error || !data) {
      return sendApiResponse(res, apiResponses.unauthorized(error?.message || "Invalid credentials"));
    }

    const user = data[0];
    if (!user) {
      return sendApiResponse(res, apiResponses.badRequest("Phone number is not registered"));
    }
    
    const isMatch = bcrypt.compareSync(password, user.password_hash);
    if (!isMatch) {
      return sendApiResponse(res, apiResponses.unauthorized("Invalid credentials"));
    }
    
    const accessToken = jwtSign({ sub: user.user_id }, "15m");
    const refreshToken = jwtSign({ sub: user.user_id }, "30d");

    // Save refresh token to DB
    await supabase.rpc("insert_refresh_token", {
      p_user_id: user.user_id,
      p_token: refreshToken,
      p_expired_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    });

    // Set refresh token cookie
    res.setHeader('Set-Cookie', `refresh_token=${refreshToken}; HttpOnly; Path=/; SameSite=Lax; Secure; Max-Age=${30 * 24 * 60 * 60}`);

    return sendApiResponse(res, {
      success: true,
      data: { accessToken, user },
      message: "Login successful"
    });
  } catch {
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
} 