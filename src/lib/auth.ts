// // lib/auth.ts
// import { SignJWT, jwtVerify } from 'jsonwebtoken'
// import { cookies } from 'next/headers'

// const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!)
// const ACCESS_TOKEN_AGE = 60 * 60      // 1h
// const REFRESH_TOKEN_AGE = 60 * 60 * 24 * 7 // 7 days

// export async function generateToken(payload: any, type: 'access' | 'refresh') {
//   const jwt = await new SignJWT(payload)
//     .setProtectedHeader({ alg: 'HS256' })
//     .setIssuedAt()
//     .setExpirationTime(type === 'access' ? ACCESS_TOKEN_AGE : REFRESH_TOKEN_AGE)
//     .sign(JWT_SECRET)
//   return jwt
// }

// export async function verifyToken(token: string) {
//   const { payload } = await jwtVerify(token, JWT_SECRET)
//   return payload
// }

// export function setAuthCookies(accessToken: string, refreshToken: string) {
//   const c = cookies()
//   c.set('access_token', accessToken, { httpOnly: true, maxAge: ACCESS_TOKEN_AGE })
//   c.set('refresh_token', refreshToken, { httpOnly: true, maxAge: REFRESH_TOKEN_AGE })
// }

// export function clearAuthCookies() {
//   const c = cookies()
//   c.delete('access_token')
//   c.delete('refresh_token')
// }
