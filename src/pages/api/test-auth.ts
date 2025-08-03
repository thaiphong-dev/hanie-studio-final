import { NextApiRequest, NextApiResponse } from 'next';
import { sendApiResponse, apiResponses } from "@/lib/apiResponse";
import { jwtVerify } from "@/utils/jwt";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];

    if (!token) {
      return sendApiResponse(res, apiResponses.unauthorized("No token provided"));
    }
    
    // Verify JWT token
    let decoded;
    try {
      decoded = jwtVerify(token);
    } catch (jwtError) {
      return sendApiResponse(res, apiResponses.unauthorized("Invalid or expired token"));
    }

    return sendApiResponse(res, {
      success: true,
      data: {
        message: "Authentication successful",
        user_id: decoded.sub,
        role: decoded.role,
        token_info: {
          issued_at: decoded.iat,
          expires_at: decoded.exp
        }
      },
      message: "Token is valid"
    });
  } catch (error) {
    console.error('Test auth error:', error);
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
} 