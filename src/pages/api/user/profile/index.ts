import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { supabase } from "@/lib/supabaseClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const { user_id } = req.query;

      if (!user_id) {
        return sendApiResponse(res, apiResponses.badRequest("User ID is required"));
      }

      // Get user profile using stored procedure
      const { data, error } = await supabase.rpc('get_customer_profile', {
        p_user_id: user_id as string
      });

      if (error) {
        console.error('Error fetching user profile:', error);
        return sendApiResponse(res, apiResponses.serverError(error.message));
      }

      return sendApiResponse(res, {
        success: true,
        data: data[0] || null,
        message: "User profile retrieved successfully"
      });
    } catch (error: any) {
      console.error('Unexpected error:', error);
      return sendApiResponse(res, apiResponses.serverError("Internal server error"));
    }
  }

  if (req.method === 'PUT') {
    try {
      const { user_id, full_name, address } = req.body;

      if (!user_id) {
        return sendApiResponse(res, apiResponses.badRequest("User ID is required"));
      }

      // Update user profile
      const { data, error } = await supabase
        .from('profiles')
        .update({
          full_name,
          address,
          updated_at: new Date().toISOString()
        })
        .eq('id', user_id)
        .select()
        .single();

      if (error) {
        console.error('Error updating user profile:', error);
        return sendApiResponse(res, apiResponses.serverError(error.message));
      }

      return sendApiResponse(res, {
        success: true,
        data,
        message: "Profile updated successfully"
      });
    } catch (error: any) {
      console.error('Unexpected error:', error);
      return sendApiResponse(res, apiResponses.serverError("Internal server error"));
    }
  }

  return sendApiResponse(res, apiResponses.methodNotAllowed());
} 