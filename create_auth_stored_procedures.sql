-- Authentication Stored Procedures
-- Run this script in your Supabase SQL editor

-- 1. Login user stored procedure
CREATE OR REPLACE FUNCTION login_user(p_phone VARCHAR)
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

-- 2. Register user stored procedure
CREATE OR REPLACE FUNCTION register_user(
  p_phone VARCHAR,
  p_password_hash TEXT,
  p_full_name TEXT,
  p_address TEXT
)
RETURNS UUID AS $$
DECLARE
  v_user_id UUID;
  v_role_id INT;
BEGIN
  -- Check if phone number already exists
  IF EXISTS (SELECT 1 FROM users WHERE phone = p_phone) THEN
    RAISE EXCEPTION 'Phone number already registered';
  END IF;

  -- Get default customer role
  SELECT id INTO v_role_id FROM roles WHERE name = 'customer';

  -- Create user
  INSERT INTO users (phone, password_hash, role_id)
  VALUES (p_phone, p_password_hash, v_role_id)
  RETURNING id INTO v_user_id;

  -- Create profile
  INSERT INTO profiles (id, full_name, address)
  VALUES (v_user_id, p_full_name, p_address);

  RETURN v_user_id;
END;
$$ LANGUAGE plpgsql;

-- 3. Get customer profile stored procedure
CREATE OR REPLACE FUNCTION get_customer_profile(p_user_id UUID)
RETURNS TABLE (
  id UUID,
  full_name TEXT,
  address TEXT,
  avatar_url TEXT,
  phone VARCHAR,
  role VARCHAR,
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

-- 4. Insert refresh token stored procedure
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

-- 5. Delete refresh token stored procedure
CREATE OR REPLACE FUNCTION delete_refresh_token(p_token TEXT)
RETURNS VOID AS $$
BEGIN
  UPDATE refresh_tokens
  SET revoked = true
  WHERE token = p_token;
END;
$$ LANGUAGE plpgsql;

-- 6. Get user by refresh token stored procedure
CREATE OR REPLACE FUNCTION get_user_by_refresh_token(p_refresh_token TEXT)
RETURNS TABLE (
  id UUID,
  phone VARCHAR,
  role VARCHAR,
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

-- Grant execute permissions to authenticated users
GRANT EXECUTE ON FUNCTION login_user(VARCHAR) TO authenticated;
GRANT EXECUTE ON FUNCTION register_user(VARCHAR, TEXT, TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION get_customer_profile(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION insert_refresh_token(UUID, TEXT, TIMESTAMPTZ) TO authenticated;
GRANT EXECUTE ON FUNCTION delete_refresh_token(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION get_user_by_refresh_token(TEXT) TO authenticated;

-- Grant execute permissions to anon users (for login/register)
GRANT EXECUTE ON FUNCTION login_user(VARCHAR) TO anon;
GRANT EXECUTE ON FUNCTION register_user(VARCHAR, TEXT, TEXT, TEXT) TO anon; 