-- Fix Function Overloading Issue
-- Run this script in your Supabase SQL Editor

-- 1. Drop all existing authentication functions to avoid overloading
DROP FUNCTION IF EXISTS login_user(VARCHAR);
DROP FUNCTION IF EXISTS login_user(TEXT);
DROP FUNCTION IF EXISTS register_user(VARCHAR, TEXT, TEXT, TEXT);
DROP FUNCTION IF EXISTS register_user(TEXT, TEXT, TEXT, TEXT);
DROP FUNCTION IF EXISTS get_customer_profile(UUID);
DROP FUNCTION IF EXISTS insert_refresh_token(UUID, TEXT, TIMESTAMPTZ);
DROP FUNCTION IF EXISTS delete_refresh_token(TEXT);
DROP FUNCTION IF EXISTS get_user_by_refresh_token(TEXT);

-- 2. Create functions with consistent parameter types (all TEXT)
CREATE OR REPLACE FUNCTION login_user(p_phone TEXT)
RETURNS TABLE (
  id UUID,
  password_hash TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    u.id,
    u.password_hash
  FROM users u
  WHERE u.phone = p_phone
    AND u.is_active = TRUE;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION register_user(
  p_phone TEXT,
  p_password_hash TEXT,
  p_full_name TEXT,
  p_address TEXT
)
RETURNS UUID AS $$
DECLARE
  v_user_id UUID;
  v_role_id INT;
BEGIN
  -- Kiểm tra trùng số điện thoại
  IF EXISTS (SELECT 1 FROM users WHERE phone = p_phone) THEN
    RAISE EXCEPTION 'Số điện thoại đã được đăng ký';
  END IF;

  -- Lấy role mặc định là customer
  SELECT id INTO v_role_id FROM roles WHERE name = 'customer';

  -- Tạo user
  INSERT INTO users (phone, password_hash, role_id)
  VALUES (p_phone, p_password_hash, v_role_id)
  RETURNING id INTO v_user_id;

  -- Tạo profile
  INSERT INTO profiles (id, full_name, address)
  VALUES (v_user_id, p_full_name, p_address);

  RETURN v_user_id;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION get_customer_profile(p_user_id UUID)
RETURNS TABLE (
  id UUID,
  full_name TEXT,
  address TEXT,
  avatar_url TEXT,
  phone TEXT,
  role TEXT,
  is_active BOOLEAN,
  points INTEGER,
  created_at TIMESTAMPTZ
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    u.id,
    p.full_name,
    p.address,
    p.avatar_url,
    u.phone,
    r.name AS role,
    u.is_active,
    u.points,
    u.created_at
  FROM users u
  LEFT JOIN profiles p ON u.id = p.id
  LEFT JOIN roles r ON u.role_id = r.id
  WHERE u.id = p_user_id;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION insert_refresh_token(
  p_user_id UUID,
  p_token TEXT,
  p_expire TIMESTAMPTZ
)
RETURNS VOID AS $$
BEGIN
  INSERT INTO refresh_tokens(user_id, token, expires_at)
  VALUES (p_user_id, p_token, p_expire);
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION delete_refresh_token(p_token TEXT)
RETURNS VOID AS $$
BEGIN
  UPDATE refresh_tokens
  SET revoked = true
  WHERE token = p_token;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION get_user_by_refresh_token(p_refresh_token TEXT)
RETURNS TABLE (
  id UUID,
  phone TEXT,
  role TEXT,
  is_active BOOLEAN,
  points INTEGER
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    u.id,
    u.phone,
    r.name AS role,
    u.is_active,
    u.points
  FROM users u
  JOIN refresh_tokens rt ON u.id = rt.user_id
  LEFT JOIN roles r ON u.role_id = r.id
  WHERE rt.token = p_refresh_token
    AND rt.revoked = false
    AND rt.expires_at > now();
END;
$$ LANGUAGE plpgsql;

-- 3. Grant execute permissions
GRANT EXECUTE ON FUNCTION login_user(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION register_user(TEXT, TEXT, TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION get_customer_profile(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION insert_refresh_token(UUID, TEXT, TIMESTAMPTZ) TO authenticated;
GRANT EXECUTE ON FUNCTION delete_refresh_token(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION get_user_by_refresh_token(TEXT) TO authenticated;

-- Grant execute permissions to anon users (for login/register)
GRANT EXECUTE ON FUNCTION login_user(TEXT) TO anon;
GRANT EXECUTE ON FUNCTION register_user(TEXT, TEXT, TEXT, TEXT) TO anon;

-- 4. Verify functions were created correctly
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