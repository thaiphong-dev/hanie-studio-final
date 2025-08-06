import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";
import bcrypt from "bcryptjs";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { phone, password, full_name, address = "", role = "customer" } = req.body;

    if (!phone || !password || !full_name) {
      return sendApiResponse(res, apiResponses.badRequest("Phone, password, and full name are required"));
    }

    // Validate phone number format (basic validation)
    const phoneRegex = /^[0-9]{10,11}$/;
    if (!phoneRegex.test(phone)) {
      return sendApiResponse(res, apiResponses.badRequest("Invalid phone number format"));
    }

    // Validate password strength
    if (password.length < 6) {
      return sendApiResponse(res, apiResponses.badRequest("Password must be at least 6 characters long"));
    }

    // Validate role
    const validRoles = ['customer', 'admin'];
    if (!validRoles.includes(role)) {
      return sendApiResponse(res, apiResponses.badRequest("Invalid role. Must be 'customer' or 'admin'"));
    }

    // Hash password
    const hashedPassword = bcrypt.hashSync(password, 12);

    // Register user using stored procedure
    const { data, error } = await supabase.rpc("register_user", {
      p_phone: phone,
      p_password_hash: hashedPassword,
      p_full_name: full_name,
      p_address: address,
      p_role: role
    });

    if (error) {
      console.error('Registration error:', error);
      
      // Handle specific database errors
      if (error.message.includes('duplicate') || error.message.includes('already exists') || error.message.includes('đã được đăng ký')) {
        return sendApiResponse(res, apiResponses.badRequest("Phone number is already registered"));
      }
      
      return sendApiResponse(res, apiResponses.serverError("Registration failed"));
    }

    return sendApiResponse(res, {
      success: true,
      data: { user_id: data },
      message: "Registration successful. Please login to continue."
    });
  } catch (error) {
    console.error('Registration error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
} 