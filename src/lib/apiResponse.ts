import { NextApiResponse } from 'next';

type ApiResponseParams<T> = {
  success: boolean;
  data?: T | null;
  error?: string | null;
  message?: string | null;
  status?: number;
  headers?: Record<string, string>;
};

export function apiResponse<T>({
  success,
  data = null,
  error = null,
  message,
  status,
  headers = {},
}: ApiResponseParams<T>) {
  // Define default messages for success and error
  const defaultMessages = {
    success: "Request succeeded",
    failure: "Request failed",
  };

  // If no message is provided, use default based on success
  const msg = message ?? (success ? defaultMessages.success : defaultMessages.failure);

  // If status is not provided, automatically use 200 for success, 400 for error
  const statusCode = status ?? (success ? 200 : 400);

  return {
    success,
    data,
    error,
    message: msg,
    status: statusCode,
    headers,
  };
}

// Helper function to send API response with NextApiResponse
export function sendApiResponse<T>(
  res: NextApiResponse,
  {
    success,
    data = null,
    error = null,
    message,
    status,
    headers = {},
  }: ApiResponseParams<T>
) {
  const response = apiResponse({
    success,
    data,
    error,
    message,
    status,
    headers,
  });

  // Set custom headers if provided
  Object.entries(headers).forEach(([key, value]) => {
    res.setHeader(key, value);
  });

  return res.status(response.status).json(response);
}

// Common response helpers
export const apiResponses = {
  success: <T>(data: T, message?: string, status = 200) =>
    apiResponse({ success: true, data, message, status }),
  
  error: (error: string, message?: string, status = 400) =>
    apiResponse({ success: false, error, message, status }),
  
  notFound: (message = "Resource not found") =>
    apiResponse({ success: false, error: "Not Found", message, status: 404 }),
  
  unauthorized: (message = "Unauthorized") =>
    apiResponse({ success: false, error: "Unauthorized", message, status: 401 }),
  
  forbidden: (message = "Forbidden") =>
    apiResponse({ success: false, error: "Forbidden", message, status: 403 }),
  
  serverError: (message = "Internal server error") =>
    apiResponse({ success: false, error: "Internal Server Error", message, status: 500 }),
  
  badRequest: (message = "Bad request") =>
    apiResponse({ success: false, error: "Bad Request", message, status: 400 }),
  
  methodNotAllowed: (message = "Method not allowed") =>
    apiResponse({ success: false, error: "Method Not Allowed", message, status: 405 }),
};
