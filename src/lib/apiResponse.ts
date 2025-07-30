type ApiResponseParams<T> = {
  success: boolean;
  data?: T | null;
  error?: string | null;
  message?: string | null; // nếu truyền thì ghi đè message mặc định
  status?: number;
};

export function apiResponse<T>({
  success,
  data = null,
  error = null,
  message,
  status,
}: ApiResponseParams<T>) {
  // Define mặc định message cho success và error
  const defaultMessages = {
    success: "Request succeeded",
    failure: "Request failed",
  };

  // Nếu không có message truyền vào, lấy mặc định theo success
  const msg =
    message ?? (success ? defaultMessages.success : defaultMessages.failure);

  // Nếu status không truyền, tự động lấy 200 nếu success, 400 nếu lỗi
  const statusCode = status ?? (success ? 200 : 400);

  return new Response(JSON.stringify({ success, data, error, message: msg }), {
    status: statusCode,
    headers: { "Content-Type": "application/json" },
  });
}
