import { NextApiRequest, NextApiResponse } from 'next';
import { jwtVerify } from "@/utils/jwt";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];
    const { oldPassword, newPassword } = req.body;

    if (!token) {
      return res.status(401).json({
        error: "Authorization token missing"
      });
    }
    
    const decoded = jwtVerify(token) as { sub: string };

    const { error } = await supabase.rpc("change_password", {
      p_user_id: decoded.sub,
      p_old_password: oldPassword,
      p_new_password: newPassword,
    });

    if (error) throw new Error(error.message);
    return res.status(200).json({ message: "Password changed" });
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : String(e);
    return res.status(400).json({ error: errorMessage });
  }
} 