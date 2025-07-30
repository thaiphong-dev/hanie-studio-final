import { NextApiRequest, NextApiResponse } from 'next';
import { jwtSign } from "@/utils/jwt";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const refreshToken = req.cookies.refresh_token;
    
    if (!refreshToken) {
      return res.status(401).json({ error: "No refresh token" });
    }

    const { data: user, error } = await supabase.rpc(
      "get_user_by_refresh_token",
      { p_refresh_token: refreshToken }
    );
    
    if (error || !user) {
      return res.status(401).json({ error: "Invalid token" });
    }

    const newAccessToken = jwtSign({ sub: user.id }, "15m");
    const newRefreshToken = jwtSign({ sub: user.id }, "30d");

    // Update refresh_token
    await supabase.rpc("insert_refresh_token", {
      p_user_id: user.id,
      p_token: newRefreshToken,
      p_expired_at: new Date(
        Date.now() + 30 * 24 * 60 * 60 * 1000
      ).toISOString(),
    });

    // Set new refresh token cookie
    res.setHeader('Set-Cookie', `refresh_token=${newRefreshToken}; HttpOnly; Path=/; Secure; Max-Age=${30 * 24 * 60 * 60}`);

    return res.status(200).json({ accessToken: newAccessToken });
  } catch {
    return res.status(401).json({ error: "Invalid refresh token" });
  }
} 