# Testing Authentication System

## Prerequisites

1. **Setup Environment Variables** in `.env.local`:
```env
JWT_SECRET=your-super-secret-jwt-key-change-in-production
REFRESH_TOKEN_SECRET=your-super-secret-refresh-key-change-in-production
SUPABASE_URL=your-supabase-url
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

2. **Create Database Tables** - Run `create_auth_tables.sql` in Supabase SQL Editor

3. **Create Stored Procedures** - Run `create_auth_stored_procedures.sql` in Supabase SQL Editor

## Step-by-Step Testing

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

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "user_id": "uuid-here"
  },
  "message": "Registration successful. Please login to continue."
}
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

**Expected Response:**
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
      "created_at": "2024-01-01T00:00:00.000Z",
      "full_name": "Test User",
      "address": "Test Address",
      "avatar_url": null
    }
  },
  "message": "Login successful"
}
```

### 3. Test Protected Endpoint

```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_FROM_LOGIN"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "phone": "0123456789",
    "role": "customer",
    "is_active": true,
    "points": 0,
    "created_at": "2024-01-01T00:00:00.000Z",
    "full_name": "Test User",
    "address": "Test Address",
    "avatar_url": null
  },
  "message": "User profile retrieved successfully"
}
```

### 4. Test Token Refresh

```bash
curl -X POST http://localhost:3000/api/auth/refresh \
  -b cookies.txt
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "new-jwt-token-here",
    "user": {
      "id": "uuid-here",
      "phone": "0123456789",
      "role": "customer",
      "is_active": true,
      "points": 0
    }
  },
  "message": "Token refreshed successfully"
}
```

### 5. Test Logout

```bash
curl -X POST http://localhost:3000/api/auth/logout \
  -b cookies.txt
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### 6. Test Invalid Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "0123456789",
    "password": "wrongpassword"
  }'
```

**Expected Response:**
```json
{
  "success": false,
  "message": "Invalid phone number or password",
  "error": "UNAUTHORIZED"
}
```

### 7. Test Invalid Token

```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer invalid-token"
```

**Expected Response:**
```json
{
  "success": false,
  "message": "Invalid or expired token",
  "error": "UNAUTHORIZED"
}
```

## Frontend Testing

### 1. Test Login Page

1. Go to `http://localhost:3000/login`
2. Enter valid credentials
3. Should redirect to `/me` page
4. Check if user data is displayed correctly

### 2. Test Registration Page

1. Go to `http://localhost:3000/register`
2. Fill in all fields
3. Submit form
4. Should redirect to login page with success message

### 3. Test Protected Routes

1. Try to access `/me` without login
2. Should redirect to login page
3. After login, should be able to access `/me`

### 4. Test Logout

1. Login successfully
2. Click logout button
3. Should redirect to login page
4. Try to access `/me` - should redirect to login

## Common Issues & Solutions

### Issue 1: "Could not find the function public.get_customer_profile"

**Solution:** Run the stored procedures script:
```sql
-- Run create_auth_stored_procedures.sql in Supabase SQL Editor
```

### Issue 2: "relation 'users' does not exist"

**Solution:** Run the tables script:
```sql
-- Run create_auth_tables.sql in Supabase SQL Editor
```

### Issue 3: "JWT_SECRET is not defined"

**Solution:** Add to `.env.local`:
```env
JWT_SECRET=your-secret-key-here
```

### Issue 4: "Unauthorized" errors

**Solutions:**
1. Check if user exists in database
2. Verify password hash is correct
3. Check if user is active
4. Verify JWT token format

### Issue 5: Cookie not being set

**Solutions:**
1. Check if running on HTTPS in production
2. Verify cookie settings in `serializeRefreshTokenCookie`
3. Check browser developer tools for cookie

## Database Verification

### Check if user was created:

```sql
SELECT u.id, u.phone, u.is_active, p.full_name, r.name as role
FROM users u
LEFT JOIN profiles p ON u.id = p.id
LEFT JOIN roles r ON u.role_id = r.id
WHERE u.phone = '0123456789';
```

### Check if refresh token was created:

```sql
SELECT rt.token, rt.expires_at, rt.revoked, u.phone
FROM refresh_tokens rt
JOIN users u ON rt.user_id = u.id
WHERE u.phone = '0123456789';
```

### Check if refresh token was revoked after logout:

```sql
SELECT rt.token, rt.revoked, rt.expires_at
FROM refresh_tokens rt
JOIN users u ON rt.user_id = u.id
WHERE u.phone = '0123456789'
ORDER BY rt.created_at DESC;
```

## Performance Testing

### Test Multiple Logins

```bash
# Test concurrent logins
for i in {1..10}; do
  curl -X POST http://localhost:3000/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"phone":"0123456789","password":"password123"}' &
done
wait
```

### Test Token Refresh Performance

```bash
# Test multiple token refreshes
for i in {1..5}; do
  curl -X POST http://localhost:3000/api/auth/refresh \
    -b cookies.txt &
done
wait
```

## Security Testing

### Test SQL Injection

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "0123456789\"; DROP TABLE users; --",
    "password": "password123"
  }'
```

### Test XSS

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "0123456789",
    "password": "password123",
    "full_name": "<script>alert(\"xss\")</script>",
    "address": "Test Address"
  }'
```

### Test Token Tampering

```bash
# Modify JWT token
MODIFIED_TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJmYWtlLWlkIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNjE2MTYxNjE2LCJleHAiOjE2MTYxNjE2NzZ9.fake-signature"

curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer $MODIFIED_TOKEN"
```

## Monitoring

### Check Application Logs

```bash
# Monitor API calls
tail -f logs/api.log

# Monitor authentication events
grep "auth" logs/application.log
```

### Check Database Logs

```sql
-- Check recent authentication attempts
SELECT 
  u.phone,
  rt.created_at as login_time,
  rt.revoked,
  rt.expires_at
FROM refresh_tokens rt
JOIN users u ON rt.user_id = u.id
ORDER BY rt.created_at DESC
LIMIT 10;
```

## Success Criteria

✅ **Registration works** - User can register with valid data  
✅ **Login works** - User can login with correct credentials  
✅ **Invalid login fails** - Wrong credentials return 401  
✅ **Protected routes work** - `/me` requires valid token  
✅ **Token refresh works** - Expired tokens can be refreshed  
✅ **Logout works** - Tokens are revoked and cookies cleared  
✅ **Error handling works** - Proper error messages returned  
✅ **Security works** - SQL injection and XSS attempts fail  
✅ **Performance is acceptable** - Response times under 500ms  
✅ **Database integrity** - Data is stored and retrieved correctly 