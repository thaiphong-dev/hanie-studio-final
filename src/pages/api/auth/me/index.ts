import { NextApiRequest, NextApiResponse } from 'next';
import { jwtVerify } from "@/utils/jwt";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }
    
    const decoded = jwtVerify(token) as { sub: string };
    const { data, error } = await supabase.rpc("get_customer_profile", {
      p_user_id: decoded.sub,
    });
    
    if (error) throw new Error(error.message);
    return res.status(200).json(data);
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
} 