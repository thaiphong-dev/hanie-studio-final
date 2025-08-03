import jwt, { SignOptions } from "jsonwebtoken";
import { serialize } from "cookie";
import type { StringValue } from "ms";
import crypto from "crypto";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || "your-refresh-secret-key-change-in-production";

if (!JWT_SECRET || JWT_SECRET === "your-secret-key-change-in-production") {
  console.warn("⚠️  Warning: Using default JWT_SECRET. Please set a secure secret in production.");
}

if (!REFRESH_TOKEN_SECRET || REFRESH_TOKEN_SECRET === "your-refresh-secret-key-change-in-production") {
  console.warn("⚠️  Warning: Using default REFRESH_TOKEN_SECRET. Please set a secure secret in production.");
}

export interface JWTPayload {
  sub: string; // user ID
  role?: string;
  iat?: number;
  exp?: number;
}

export function jwtSign(
  payload: JWTPayload,
  expiresIn: StringValue = "15m",
  secret: string = JWT_SECRET
): string {
  const options: SignOptions = { 
    expiresIn,
    issuer: "hanie-studio",
    audience: "hanie-studio-users"
  };
  return jwt.sign(payload, secret, options);
}

export function jwtVerify(token: string, secret: string = JWT_SECRET): JWTPayload {
  try {
    return jwt.verify(token, secret, {
      issuer: "hanie-studio",
      audience: "hanie-studio-users"
    }) as JWTPayload;
  } catch (error) {
    throw new Error(`Token verification failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export function generateRefreshToken(): string {
  return crypto.randomBytes(64).toString('hex');
}

export function serializeRefreshTokenCookie(token: string) {
  return serialize("refresh_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  });
}

export function clearRefreshTokenCookie() {
  return serialize("refresh_token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
  });
}
