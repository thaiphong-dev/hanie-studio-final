# 🔄 Authentication Flow Refactor Guide

## 🎯 Tổng quan

Đã refactor toàn bộ luồng authentication với các cải tiến:

### ✅ **Những gì đã được cập nhật:**

1. **Header Component** - Dropdown menu với hover effects
2. **Login/Register Pages** - UI đơn giản, clean
3. **Redirect Logic** - Xử lý redirect thông minh
4. **Protected Routes** - Bảo vệ routes hiệu quả
5. **Auth Hooks** - Tách biệt logic redirect

## 🎨 **Header Component (`site-header.tsx`)**

### **Features:**
- ✅ **Dropdown menu** với "Đăng nhập/Đăng ký"
- ✅ **Hover effects** cho từng option
- ✅ **Click navigation** đến đúng trang
- ✅ **User info display** khi đã đăng nhập
- ✅ **Logout functionality** với dropdown

### **UI States:**
```typescript
// Not logged in
<button>Đăng nhập/Đăng ký</button>
  ├── Đăng nhập → /login
  └── Đăng ký → /register

// Logged in  
<button>{userName}</button>
  ├── Tài khoản của tôi → /me
  └── Đăng xuất → logout()
```

## 🔐 **Login Page (`login.tsx`)**

### **Features:**
- ✅ **Clean UI** với Tailwind CSS
- ✅ **Form validation** cơ bản
- ✅ **Password visibility toggle**
- ✅ **Error handling** với user-friendly messages
- ✅ **Redirect logic** thông minh

### **Redirect Logic:**
```typescript
// After successful login
const returnUrl = router.query.returnUrl as string;
if (returnUrl) {
  router.push(returnUrl); // Back to original page
} else {
  router.push('/'); // Home page
}
```

## 📝 **Register Page (`register.tsx`)**

### **Features:**
- ✅ **Consistent UI** với login page
- ✅ **All required fields** (name, phone, password, address)
- ✅ **Form validation**
- ✅ **Redirect to login** sau khi đăng ký thành công

## 🛡️ **Protected Route (`ProtectedRoute.tsx`)**

### **Features:**
- ✅ **Automatic redirect** nếu chưa đăng nhập
- ✅ **Save current URL** để redirect back
- ✅ **Loading state** trong khi check auth
- ✅ **Clean error handling**

### **Usage:**
```typescript
import ProtectedRoute from '@/components/common/ProtectedRoute';

<ProtectedRoute>
  <YourProtectedComponent />
</ProtectedRoute>
```

## 🔄 **Auth Redirect (`AuthRedirect.tsx`)**

### **Features:**
- ✅ **Redirect authenticated users** away from auth pages
- ✅ **Prevent access** to login/register when already logged in
- ✅ **Loading state** during redirect

### **Usage:**
```typescript
import AuthRedirect from '@/components/common/AuthRedirect';

<AuthRedirect>
  <LoginPage />
</AuthRedirect>
```

## 🎣 **Auth Hooks (`useAuth.ts`)**

### **Changes:**
- ✅ **Removed automatic redirects** from hooks
- ✅ **Let components handle** redirect logic
- ✅ **Cleaner separation** of concerns
- ✅ **Better error handling**

### **Available Hooks:**
```typescript
const { mutateAsync: login, isPending, error } = useLogin();
const { mutateAsync: register, isPending, error } = useRegister();
const { mutateAsync: logout } = useLogout();
const { mutateAsync: refreshToken } = useRefreshToken();
```

## 🧪 **Testing**

### **Run Complete Test:**
```bash
node test_auth_flow.js
```

### **Expected Output:**
```
🧪 Testing Complete Authentication Flow

📝 Step 1: Testing Registration...
✅ Registration: SUCCESS

🔐 Step 2: Testing Login...
✅ Login: SUCCESS

🛡️ Step 3: Testing Protected Endpoint...
✅ Protected Endpoint: SUCCESS

🔄 Step 4: Testing Token Refresh...
✅ Token Refresh: SUCCESS

🚪 Step 5: Testing Logout...
✅ Logout: SUCCESS

🔒 Step 6: Testing Access After Logout...
✅ Access After Logout: CORRECTLY BLOCKED
```

## 🎯 **User Experience Flow**

### **1. Not Logged In:**
```
User visits protected page
↓
Redirected to /login?returnUrl=/protected-page
↓
User logs in successfully
↓
Redirected back to /protected-page
```

### **2. Already Logged In:**
```
User visits /login or /register
↓
Redirected to / (home page)
```

### **3. Header Navigation:**
```
User clicks "Đăng nhập/Đăng ký"
↓
Dropdown opens with options
↓
User clicks "Đăng nhập" → /login
User clicks "Đăng ký" → /register
```

### **4. After Login:**
```
Header shows user name
↓
Click user name → dropdown opens
↓
"Tài khoản của tôi" → /me
"Đăng xuất" → logout and redirect to /
```

## 🔧 **Setup Instructions**

### **1. Database Setup:**
```sql
-- Run in Supabase SQL Editor
-- fix_function_overloading.sql
```

### **2. Test Authentication:**
```bash
# Test complete flow
node test_auth_flow.js

# Test individual endpoints
node quick_test_fix.js
```

### **3. Manual Testing:**
```bash
# Registration
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"phone":"0377612701","password":"password123","full_name":"Test User","address":"Test Address"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone":"0377612701","password":"password123"}'

# Protected endpoint
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"

# Logout
curl -X POST http://localhost:3000/api/auth/logout \
  -b cookies.txt
```

## 🎉 **Benefits**

1. **Better UX** - Smooth redirects and clear navigation
2. **Cleaner Code** - Separated concerns and reusable components
3. **Better Security** - Proper protected routes and auth checks
4. **Consistent UI** - Unified design across auth pages
5. **Easy Testing** - Comprehensive test scripts
6. **Maintainable** - Clear structure and documentation

## 🚀 **Next Steps**

1. **Test the complete flow** using the provided scripts
2. **Verify UI behavior** in different scenarios
3. **Check mobile responsiveness** of the header dropdown
4. **Add additional features** like "Remember me" or "Forgot password"
5. **Implement role-based redirects** for admin users

---

**🎯 Success Criteria:**
- [ ] Header shows dropdown with login/register options
- [ ] Login redirects to previous page or home
- [ ] Register redirects to login after success
- [ ] Protected routes redirect to login with return URL
- [ ] Auth pages redirect authenticated users away
- [ ] Logout clears session and redirects to home
- [ ] All tests pass successfully 