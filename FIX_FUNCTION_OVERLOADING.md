# 🔧 Fix Function Overloading Issue

## 🚨 Vấn đề
Lỗi `PGRST203`: `Could not choose the best candidate function between: public.login_user(p_phone => character varying), public.login_user(p_phone => text)`

**Nguyên nhân:** Có 2 phiên bản của cùng một function với parameter types khác nhau (`VARCHAR` và `TEXT`)

## ✅ Giải pháp

### **Bước 1: Chạy script fix**
```sql
-- Chạy trong Supabase SQL Editor:
-- fix_function_overloading.sql
```

Script này sẽ:
1. ✅ Xóa tất cả functions cũ (cả VARCHAR và TEXT versions)
2. ✅ Tạo lại functions với parameter types nhất quán (tất cả TEXT)
3. ✅ Set permissions đúng
4. ✅ Verify functions được tạo thành công

### **Bước 2: Test nhanh**
```bash
node quick_test_fix.js
```

### **Bước 3: Verify trong database**
```sql
-- Kiểm tra functions đã được tạo đúng
SELECT 
  routine_name, 
  routine_type,
  data_type
FROM information_schema.routines 
WHERE routine_schema = 'public' 
AND routine_name IN (
  'login_user', 
  'register_user', 
  'get_customer_profile', 
  'insert_refresh_token', 
  'delete_refresh_token', 
  'get_user_by_refresh_token'
)
ORDER BY routine_name;
```

## 🎯 Kết quả mong đợi

Sau khi chạy fix script, bạn sẽ thấy:

### **Database:**
- ✅ Chỉ có 1 version của mỗi function
- ✅ Tất cả parameters đều là TEXT type
- ✅ Permissions được set đúng

### **Test Results:**
```
🧪 Quick Test - Function Overloading Fix

📝 1. Testing Registration...
✅ Registration: SUCCESS
   User ID: uuid-here

🔐 2. Testing Login...
✅ Login: SUCCESS
   Access Token: PRESENT
   User Role: customer
   Cookies: SET

🛡️ 3. Testing Protected Endpoint...
✅ Protected Endpoint: SUCCESS
   User Phone: 0377612701
```

## 🔍 Troubleshooting

### **Nếu vẫn gặp lỗi:**

1. **Kiểm tra xem có functions nào còn sót:**
```sql
SELECT routine_name, routine_type 
FROM information_schema.routines 
WHERE routine_schema = 'public' 
AND routine_name LIKE '%login%' OR routine_name LIKE '%register%';
```

2. **Xóa manual nếu cần:**
```sql
DROP FUNCTION IF EXISTS login_user(VARCHAR);
DROP FUNCTION IF EXISTS login_user(TEXT);
DROP FUNCTION IF EXISTS register_user(VARCHAR, TEXT, TEXT, TEXT);
DROP FUNCTION IF EXISTS register_user(TEXT, TEXT, TEXT, TEXT);
```

3. **Tạo lại từ đầu:**
```sql
-- Chạy lại fix_function_overloading.sql
```

## 🎉 Success Criteria

- [ ] Không còn lỗi `PGRST203`
- [ ] Registration hoạt động
- [ ] Login hoạt động và trả về access token
- [ ] Protected endpoints hoạt động
- [ ] Tất cả stored procedures sử dụng TEXT parameters

## 📝 Lưu ý

- **Parameter types:** Tất cả string parameters giờ đều là `TEXT` thay vì `VARCHAR`
- **Consistency:** Điều này đảm bảo không có function overloading
- **Performance:** Không ảnh hưởng đến performance
- **Compatibility:** Vẫn tương thích với tất cả data types 