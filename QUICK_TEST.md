# Quick Authentication Test Guide

## Setup (5 minutes)

### 1. Setup Environment Variables
Add to `.env.local`:
```env
JWT_SECRET=your-secret-key-here
REFRESH_TOKEN_SECRET=your-refresh-secret-here
SUPABASE_URL=your-supabase-url
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 2. Setup Database
Run `setup_auth_database.sql` in Supabase SQL Editor

## Quick Test Commands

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

### 3. Test Logout
```bash
curl -X POST http://localhost:3000/api/auth/logout \
  -b cookies.txt
```

## Expected Results

### Registration Success:
```json
{
  "success": true,
  "data": { "user_id": "uuid-here" },
  "message": "Registration successful. Please login to continue."
}
```

### Login Success:
```json
{
  "success": true,
  "data": {
    "accessToken": "jwt-token-here",
    "user": {
      "id": "uuid-here",
      "phone": "0123456789",
      "role": "customer",
      "is_active": true,
      "points": 0,
      "full_name": "Test User",
      "address": "Test Address"
    }
  },
  "message": "Login successful"
}
```

### Logout Success:
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

## Troubleshooting

### If you get "relation does not exist":
- Run `setup_auth_database.sql` in Supabase SQL Editor

### If you get "JWT_SECRET is not defined":
- Add JWT_SECRET to `.env.local`

### If you get "unauthorized":
- Check if user exists in database
- Verify password is correct

## Database Verification

Check if user was created:
```sql
SELECT u.id, u.phone, p.full_name, r.name as role
FROM users u
LEFT JOIN profiles p ON u.id = p.id
LEFT JOIN roles r ON u.role_id = r.id
WHERE u.phone = '0123456789';
```

Check if refresh token was created:
```sql
SELECT rt.token, rt.expires_at, rt.revoked, u.phone
FROM refresh_tokens rt
JOIN users u ON rt.user_id = u.id
WHERE u.phone = '0123456789';
``` 