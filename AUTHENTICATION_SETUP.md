# Authentication System Setup Guide

## Overview

The authentication system has been completely refactored to provide secure, robust authentication with JWT tokens and refresh tokens. The system includes:

- **JWT Access Tokens** (15 minutes expiry)
- **Refresh Tokens** (30 days expiry, stored in HTTP-only cookies)
- **Automatic token refresh**
- **Secure logout with token revocation**
- **Proper error handling**

## Environment Variables

Add these to your `.env.local` file:

```env
# JWT Secrets (CHANGE THESE IN PRODUCTION!)
JWT_SECRET=your-super-secret-jwt-key-change-in-production
REFRESH_TOKEN_SECRET=your-super-secret-refresh-key-change-in-production

# Supabase
SUPABASE_URL=your-supabase-url
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

## Database Schema Requirements

Ensure your database has these tables:

### `users` table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone VARCHAR(15) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role_id INTEGER REFERENCES roles(id),
  is_active BOOLEAN DEFAULT true,
  points INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

### `refresh_tokens` table
```sql
CREATE TABLE refresh_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  token TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

### `profiles` table
```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  full_name TEXT,
  address TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

### `roles` table
```sql
CREATE TABLE roles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO roles (name) VALUES ('customer'), ('admin');
```

## Stored Procedures

The system uses these stored procedures (already defined in `SP.txt`):

1. `login_user(p_phone)` - Returns user ID and password hash
2. `register_user(p_phone, p_password_hash, p_full_name, p_address)` - Creates new user
3. `get_customer_profile(p_user_id)` - Returns full user profile
4. `insert_refresh_token(p_user_id, p_token, p_expire)` - Saves refresh token
5. `delete_refresh_token(p_token)` - Revokes refresh token
6. `get_user_by_refresh_token(p_refresh_token)` - Validates refresh token

## API Endpoints

### Authentication Endpoints

1. **POST /api/auth/register**
   ```json
   {
     "phone": "0123456789",
     "password": "password123",
     "full_name": "John Doe",
     "address": "123 Main St"
   }
   ```

2. **POST /api/auth/login**
   ```json
   {
     "phone": "0123456789",
     "password": "password123"
   }
   ```

3. **POST /api/auth/logout**
   - No body required
   - Clears refresh token cookie

4. **POST /api/auth/refresh**
   - No body required
   - Uses refresh token from cookie

5. **GET /api/auth/me**
   - Requires Authorization header: `Bearer <access_token>`

### Test Endpoint

6. **GET /api/test-auth**
   - Requires Authorization header: `Bearer <access_token>`
   - Returns token validation info

## Testing the Authentication Flow

### 1. Test Registration
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "0123456789",
    "password": "password123",
    "full_name": "Test User",
    "address": "Test Address"
  }'
```

### 2. Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "0123456789",
    "password": "password123"
  }' \
  -c cookies.txt
```

### 3. Test Protected Endpoint
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 4. Test Token Refresh
```bash
curl -X POST http://localhost:3000/api/auth/refresh \
  -b cookies.txt
```

### 5. Test Logout
```bash
curl -X POST http://localhost:3000/api/auth/logout \
  -b cookies.txt
```

## Security Features

### 1. JWT Security
- Tokens include issuer and audience claims
- Access tokens expire in 15 minutes
- Refresh tokens are cryptographically secure random strings

### 2. Cookie Security
- Refresh tokens stored in HTTP-only cookies
- Secure flag in production
- SameSite=Lax for CSRF protection

### 3. Password Security
- Passwords hashed with bcrypt (12 rounds)
- Minimum 6 characters required
- Phone number validation

### 4. Token Management
- Refresh tokens revoked on logout
- Automatic token refresh before expiry
- Database validation of refresh tokens

## Error Handling

The system provides consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "ERROR_CODE"
}
```

Common error codes:
- `UNAUTHORIZED` - Invalid credentials or expired token
- `BAD_REQUEST` - Invalid input data
- `SERVER_ERROR` - Internal server error
- `NOT_FOUND` - Resource not found

## Frontend Integration

### 1. Login Hook
```typescript
const { mutate: login, isLoading } = useLogin();

login({
  phone: "0123456789",
  password: "password123"
});
```

### 2. Logout Hook
```typescript
const { mutate: logout } = useLogout();

logout();
```

### 3. Auto Refresh
The system automatically refreshes tokens every 14 minutes (before 15-minute expiry).

## Troubleshooting

### Common Issues

1. **500 Error on Logout**
   - Check if `delete_refresh_token` stored procedure exists
   - Verify database connection

2. **401 Unauthorized**
   - Check JWT_SECRET environment variable
   - Verify token format in Authorization header

3. **Refresh Token Not Working**
   - Check if cookies are being set properly
   - Verify `get_user_by_refresh_token` stored procedure

4. **Database Errors**
   - Ensure all required tables exist
   - Check stored procedure permissions
   - Verify Supabase connection

### Debug Mode

Enable debug logging by setting:
```env
DEBUG_AUTH=true
```

This will log detailed authentication information to the console.

## Production Checklist

- [ ] Change JWT_SECRET and REFRESH_TOKEN_SECRET
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Set secure cookie flags
- [ ] Configure proper CORS
- [ ] Set up monitoring and logging
- [ ] Test all authentication flows
- [ ] Verify token revocation works
- [ ] Check automatic refresh functionality 