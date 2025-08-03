# Authentication Debug Guide

## 🔍 Current Issues
1. Login thành công nhưng không có token
2. Lỗi authentication khi truy cập protected endpoints
3. Refresh token error với `user.is_active` undefined

## 🛠️ Debug Steps

### Step 1: Check Environment Variables
```bash
# Check if these are set in .env.local
echo "JWT_SECRET: $JWT_SECRET"
echo "REFRESH_TOKEN_SECRET: $REFRESH_TOKEN_SECRET"
echo "SUPABASE_URL: $SUPABASE_URL"
echo "SUPABASE_SERVICE_ROLE_KEY: $SUPABASE_SERVICE_ROLE_KEY"
```

### Step 2: Check Database Tables
Run in Supabase SQL Editor:
```sql
-- Check if tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('users', 'profiles', 'roles', 'refresh_tokens');

-- Check if roles exist
SELECT * FROM roles;

-- Check if any users exist
SELECT u.id, u.phone, p.full_name, r.name as role
FROM users u
LEFT JOIN profiles p ON u.id = p.id
LEFT JOIN roles r ON u.role_id = r.id
LIMIT 5;
```

### Step 3: Test Registration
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

### Step 4: Test Login with Verbose Logging
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "0123456789",
    "password": "password123"
  }' \
  -v
```

### Step 5: Check Server Logs
Look for these log messages in your terminal:
- `🔐 Login attempt for phone: 0123456789`
- `🔍 Fetching user from database...`
- `📊 Users found: 1`
- `✅ User found: { id: ..., phone: ..., role: ... }`
- `🔐 Verifying password...`
- `✅ Password verified successfully`
- `🎫 Generating tokens...`
- `✅ Tokens generated: { accessTokenLength: ..., refreshTokenLength: ... }`
- `💾 Saving refresh token to database...`
- `✅ Refresh token saved to database`
- `🍪 Setting refresh token cookie...`
- `✅ Cookie header set: ...`
- `✅ Login successful for user: ...`
- `📤 Sending response with access token length: ...`

### Step 6: Test Token Validation
If login returns an access token, test it:
```bash
# Replace YOUR_ACCESS_TOKEN with the actual token
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Step 7: Check JWT Token
Decode the JWT token to see if it's valid:
```bash
# Install jwt-cli if you don't have it
npm install -g jwt-cli

# Decode the token (replace YOUR_TOKEN)
echo "YOUR_ACCESS_TOKEN" | jwt decode
```

## 🐛 Common Issues & Solutions

### Issue 1: "JWT_SECRET is not defined"
**Solution:**
```env
# Add to .env.local
JWT_SECRET=your-super-secret-jwt-key-change-in-production
REFRESH_TOKEN_SECRET=your-super-secret-refresh-key-change-in-production
```

### Issue 2: "relation 'users' does not exist"
**Solution:**
```sql
-- Run setup_auth_database.sql in Supabase SQL Editor
```

### Issue 3: "Cannot read properties of undefined (reading 'is_active')"
**Solution:**
- Fixed in refresh API by separating token and user queries
- Check if user data is properly structured

### Issue 4: Login succeeds but no access token
**Possible Causes:**
1. JWT signing fails silently
2. Response structure is wrong
3. Environment variables not loaded

**Debug:**
```javascript
// Add this to login API before sending response
console.log('Final response data:', {
  success: true,
  data: { 
    accessToken: accessToken.substring(0, 20) + '...', // Show first 20 chars
    user: userResponse 
  },
  message: "Login successful"
});
```

### Issue 5: Cookies not being set
**Possible Causes:**
1. Cookie settings too restrictive
2. HTTPS required in production
3. Domain/path issues

**Debug:**
```javascript
// Check cookie settings in jwt.ts
console.log('Cookie settings:', {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 30 * 24 * 60 * 60
});
```

## 🧪 Test Scripts

### Run Simple Test
```bash
node test_auth_simple.js
```

### Run Detailed Debug
```bash
node debug_auth.js
```

## 📊 Expected Database State

After successful registration and login:

```sql
-- Should have 1 user
SELECT COUNT(*) as user_count FROM users;

-- Should have 1 profile
SELECT COUNT(*) as profile_count FROM profiles;

-- Should have 1 active refresh token
SELECT COUNT(*) as token_count FROM refresh_tokens WHERE revoked = false;

-- Check user details
SELECT 
  u.id,
  u.phone,
  u.is_active,
  p.full_name,
  r.name as role,
  rt.token as refresh_token,
  rt.revoked,
  rt.expires_at
FROM users u
LEFT JOIN profiles p ON u.id = p.id
LEFT JOIN roles r ON u.role_id = r.id
LEFT JOIN refresh_tokens rt ON u.id = rt.user_id
WHERE u.phone = '0123456789';
```

## 🔧 Quick Fixes

### If JWT tokens are not being generated:
1. Check JWT_SECRET environment variable
2. Verify jsonwebtoken package is installed
3. Check for any errors in jwtSign function

### If cookies are not being set:
1. Check if running on HTTPS in production
2. Verify cookie settings in serializeRefreshTokenCookie
3. Check browser developer tools for cookie

### If database queries fail:
1. Verify Supabase connection
2. Check table permissions
3. Ensure tables exist and have correct structure

## 📝 Next Steps

1. Run the debug scripts to identify the exact issue
2. Check server logs for error messages
3. Verify database state
4. Test each API endpoint individually
5. Check environment variables
6. Verify JWT token generation and validation 