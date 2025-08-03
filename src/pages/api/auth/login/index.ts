import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { jwtSign, generateRefreshToken, serializeRefreshTokenCookie } from "@/utils/jwt";
import { supabase } from "@/lib/supabaseClient";
import bcrypt from "bcryptjs";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { phone, password } = req.body;
    console.log('🔐 Login attempt for phone:', phone);

    if (!phone || !password) {
      console.log('❌ Missing phone or password');
      return sendApiResponse(res, apiResponses.badRequest("Phone and password are required"));
    }

    // Get user from database using stored procedure
    console.log('🔍 Fetching user from database...');
    const { data: users, error } = await supabase.rpc("login_user", {
      p_phone: phone,
    });
    
    if (error) {
      console.error('❌ Database error:', error);
      return sendApiResponse(res, apiResponses.serverError("Database error occurred"));
    }

    console.log('📊 Users found:', users?.length || 0);

    if (!users || users.length === 0) {
      console.log('❌ No user found with phone:', phone);
      return sendApiResponse(res, apiResponses.unauthorized("Invalid phone number or password"));
    }

    const user = users[0];
    console.log('✅ User found:', { id: user.id });
    
    // Verify password
    console.log('🔐 Verifying password...');
    const isPasswordValid = bcrypt.compareSync(password, user.password_hash);
    if (!isPasswordValid) {
      console.log('❌ Invalid password for user:', user.id);
      return sendApiResponse(res, apiResponses.unauthorized("Invalid phone number or password"));
    }
    console.log('✅ Password verified successfully');

    // Get full user profile using stored procedure
    console.log('👤 Fetching user profile...');
    const { data: profileData, error: profileError } = await supabase.rpc("get_customer_profile", {
      p_user_id: user.id,
    });

    if (profileError || !profileData || profileData.length === 0) {
      console.error('❌ Profile fetch error:', profileError);
      return sendApiResponse(res, apiResponses.serverError("Failed to fetch user profile"));
    }

    const userProfile = profileData[0];
    console.log('✅ Profile found:', { id: userProfile.id, phone: userProfile.phone, role: userProfile.role });

    // Generate tokens
    console.log('🎫 Generating tokens...');
    const accessToken = jwtSign({ 
      sub: userProfile.id,
      role: userProfile.role
    }, "15m");
    
    const refreshToken = generateRefreshToken();
    console.log('✅ Tokens generated:', { 
      accessTokenLength: accessToken.length,
      refreshTokenLength: refreshToken.length 
    });
    
    // Save refresh token to database using stored procedure
    console.log('💾 Saving refresh token to database...');
    const { error: tokenError } = await supabase.rpc("insert_refresh_token", {
      p_user_id: userProfile.id,
      p_token: refreshToken,
      p_expire: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    });

    if (tokenError) {
      console.error('❌ Token save error:', tokenError);
      return sendApiResponse(res, apiResponses.serverError("Failed to create session"));
    }
    console.log('✅ Refresh token saved to database');

    // Set refresh token cookie
    console.log('🍪 Setting refresh token cookie...');
    const cookieHeader = serializeRefreshTokenCookie(refreshToken);
    res.setHeader('Set-Cookie', cookieHeader);
    console.log('✅ Cookie header set:', cookieHeader);

    // Return user data without sensitive information
    const userResponse = {
      id: userProfile.id,
      phone: userProfile.phone,
      role: userProfile.role,
      is_active: userProfile.is_active,
      points: userProfile.points || 0,
      created_at: userProfile.created_at,
      full_name: userProfile.full_name || null,
      address: userProfile.address || null,
      avatar_url: userProfile.avatar_url || null
    };

    console.log('✅ Login successful for user:', userResponse.id);
    console.log('📤 Sending response with access token length:', accessToken.length);

    return sendApiResponse(res, {
      success: true,
      data: { 
        accessToken, 
        user: userResponse 
      },
      message: "Login successful"
    });
  } catch (error) {
    console.error('❌ Login error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
} 