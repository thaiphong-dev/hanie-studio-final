# Test Authentication with Stored Procedures

## 🎯 Đã cập nhật để sử dụng Stored Procedures từ SP.txt

### **Các API đã được cập nhật:**

#### 1. **Login API** (`/api/auth/login`)
- ✅ Sử dụng `login_user(p_phone)` để lấy user và password_hash
- ✅ Sử dụng `get_customer_profile(p_user_id)` để lấy thông tin đầy đủ
- ✅ Sử dụng `insert_refresh_token(p_user_id, p_token, p_expire)` để lưu token

#### 2. **Register API** (`/api/auth/register`)
- ✅ Sử dụng `register_user(p_phone, p_password_hash, p_full_name, p_address)` để tạo user và profile

#### 3. **Me API** (`/api/auth/me`)
- ✅ Sử dụng `get_customer_profile(p_user_id)` để lấy thông tin user

#### 4. **Refresh API** (`/api/auth/refresh`)
- ✅ Sử dụng `get_user_by_refresh_token(p_refresh_token)` để validate token
- ✅ Sử dụng `delete_refresh_token(p_token)` để revoke token cũ
- ✅ Sử dụng `insert_refresh_token(p_user_id, p_token, p_expire)` để lưu token mới

#### 5. **Logout API** (`/api/auth/logout`)
- ✅ Sử dụng `delete_refresh_token(p_token)` để revoke token

## 🚀 Setup và Test

### 1. **Setup Database**
```sql
-- Chạy trong Supabase SQL Editor:
-- 1. setup_auth_database.sql (tạo tables)
-- 2. create_auth_stored_procedures_final.sql (tạo stored procedures)
```

### 2. **Test Registration**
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
  "data": { "user_id": "uuid-here" },
  "message": "Registration successful. Please login to continue."
}
```

### 3. **Test Login**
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
      "full_name": "Test User",
      "address": "Test Address",
      "avatar_url": null
    }
  },
  "message": "Login successful"
}
```

### 4. **Test Protected Endpoint**
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 5. **Test Logout**
```bash
curl -X POST http://localhost:3000/api/auth/logout \
  -b cookies.txt
```

## 🔍 Server Logs

Khi test, bạn sẽ thấy các log messages:

### **Registration:**
- `📝 Registration attempt for phone: 0123456789`
- `✅ User registered successfully: uuid-here`

### **Login:**
- `🔐 Login attempt for phone: 0123456789`
- `🔍 Fetching user from database...`
- `✅ User found: { id: ... }`
- `🔐 Verifying password...`
- `✅ Password verified successfully`
- `👤 Fetching user profile...`
- `✅ Profile found: { id: ..., phone: ..., role: ... }`
- `🎫 Generating tokens...`
- `✅ Tokens generated: { accessTokenLength: ..., refreshTokenLength: ... }`
- `💾 Saving refresh token to database...`
- `✅ Refresh token saved to database`
- `🍪 Setting refresh token cookie...`
- `✅ Cookie header set: ...`
- `✅ Login successful for user: ...`

### **Logout:**
- `🚪 Logout attempt`
- `🗑️ Revoking refresh token in database...`
- `✅ Refresh token revoked successfully`
- `🍪 Clearing refresh token cookie...`
- `✅ Cookie cleared`

## 🧪 Test Scripts

### **Run Simple Test:**
```bash
node test_auth_simple.js
```

### **Run Detailed Debug:**
```bash
node debug_auth.js
```

## 📊 Database Verification

### **Check Stored Procedures:**
```sql
-- Kiểm tra stored procedures đã được tạo
SELECT routine_name, routine_type 
FROM information_schema.routines 
WHERE routine_schema = 'public' 
AND routine_name IN (
  'login_user', 
  'register_user', 
  'get_customer_profile', 
  'insert_refresh_token', 
  'delete_refresh_token', 
  'get_user_by_refresh_token'
);
```

### **Check User Data:**
```sql
-- Kiểm tra user đã được tạo
SELECT u.id, u.phone, p.full_name, r.name as role
FROM users u
LEFT JOIN profiles p ON u.id = p.id
LEFT JOIN roles r ON u.role_id = r.id
WHERE u.phone = '0123456789';
```

### **Check Refresh Token:**
```sql
-- Kiểm tra refresh token
SELECT rt.token, rt.expires_at, rt.revoked, u.phone
FROM refresh_tokens rt
JOIN users u ON rt.user_id = u.id
WHERE u.phone = '0123456789';
```

## 🎉 Lợi ích của việc sử dụng Stored Procedures

1. **Bảo mật tốt hơn** - Logic được ẩn trong database
2. **Performance tốt hơn** - Ít network calls
3. **Consistency** - Logic được centralize
4. **Maintainability** - Dễ maintain và update
5. **Reusability** - Có thể reuse cho các API khác

## ✅ Success Criteria

- [ ] Registration sử dụng `register_user` SP
- [ ] Login sử dụng `login_user` và `get_customer_profile` SPs
- [ ] Me API sử dụng `get_customer_profile` SP
- [ ] Refresh sử dụng `get_user_by_refresh_token` SP
- [ ] Logout sử dụng `delete_refresh_token` SP
- [ ] Tất cả stored procedures được tạo thành công
- [ ] Permissions được set đúng cho authenticated và anon users 