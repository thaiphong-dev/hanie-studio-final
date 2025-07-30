import jwt, { SignOptions } from "jsonwebtoken";
import { serialize } from "cookie";
import type { StringValue } from "ms";

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET!;
const REFRESH_TOKEN_EXPIRES_IN = 7 * 24 * 60 * 60; // 7 ngày

export function signAccessToken(userId: string) {
  return jwt.sign({ userId }, ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
}

export function signRefreshToken() {
  // Refresh token không nhất thiết phải là JWT, có thể random string
  // Dùng crypto để tạo token an toàn
  return [...Array(64)]
    .map(() => Math.floor(Math.random() * 16).toString(16))
    .join("");
}

export function serializeRefreshTokenCookie(token: string) {
  return serialize("refresh_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_TOKEN_EXPIRES_IN,
  });
}

const SECRET = process.env.JWT_SECRET || "secret_key";

if (!SECRET) {
  throw new Error("Missing JWT_SECRET in environment variables");
}
export function jwtSign(
  payload: string | object | Buffer,
  expiresIn: StringValue = "15m"
): string {
  const options: SignOptions = { expiresIn };
  return jwt.sign(payload, SECRET, options);
}
export function jwtVerify(token: string) {
  return jwt.verify(token, SECRET) as unknown;
}
