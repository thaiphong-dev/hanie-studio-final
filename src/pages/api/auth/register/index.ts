import { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from "@/lib/supabaseClient";
import bcrypt from "bcryptjs";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { phone, password, full_name } = req.body;

    // Hash password
    const hashedPassword = bcrypt.hashSync(password, 10);
    const { data, error } = await supabase.rpc("register_user", {
      p_phone: phone,
      p_password_hash: hashedPassword,
      p_full_name: full_name,
      p_address: "",
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(201).json({ user_id: data });
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : String(e);
    return res.status(400).json({ error: errorMessage });
  }
} 