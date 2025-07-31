import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";
import bcrypt from "bcryptjs";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { phone, password, full_name } = req.body;

    if (!phone || !password || !full_name) {
      return sendApiResponse(res, apiResponses.badRequest("Phone, password, and full name are required"));
    }

    // Hash password
    const hashedPassword = bcrypt.hashSync(password, 10);
    const { data, error } = await supabase.rpc("register_user", {
      p_phone: phone,
      p_password_hash: hashedPassword,
      p_full_name: full_name,
      p_address: "",
    });

    if (error) {
      return sendApiResponse(res, apiResponses.badRequest(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: { user_id: data },
      message: "Registration successful"
    });
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : String(e);
    return sendApiResponse(res, apiResponses.serverError(errorMessage));
  }
} 