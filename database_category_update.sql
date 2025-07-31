-- ============================================================================
-- UPDATE CATEGORY TABLE SCHEMA
-- ============================================================================

-- Add new columns to categories table
ALTER TABLE categories 
ADD COLUMN IF NOT EXISTS description JSONB,
ADD COLUMN IF NOT EXISTS duration INTEGER DEFAULT 60,
ADD COLUMN IF NOT EXISTS image_url VARCHAR(500),
ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS sort_order INTEGER DEFAULT 0;

-- Update existing categories with sample data
UPDATE categories SET 
  description = '{"en": "Enhance your eyes with our premium eyelash extensions. From classic to volume styles.", "vi": "Làm nổi bật đôi mắt của bạn với dịch vụ nối mi cao cấp. Từ kiểu classic đến volume."}',
  duration = 90,
  image_url = '/images/services/eyelash/animelash.jpg',
  is_active = true,
  sort_order = 1
WHERE name->>'en' = 'Eyelash Extensions' OR name->>'vi' = 'Nối Mi';

UPDATE categories SET 
  description = '{"en": "Perfect your brows with our professional eyebrow services including threading and tinting.", "vi": "Hoàn thiện lông mày với dịch vụ chuyên nghiệp bao gồm nhổ và nhuộm."}',
  duration = 60,
  image_url = '/images/services/eyebrow/taodang.jpg',
  is_active = true,
  sort_order = 2
WHERE name->>'en' = 'Eyebrow Services' OR name->>'vi' = 'Dịch Vụ Lông Mày';

UPDATE categories SET 
  description = '{"en": "Beautiful nails with our comprehensive nail services including gel, acrylic, and nail art.", "vi": "Làm đẹp móng tay với dịch vụ nail toàn diện bao gồm gel, acrylic và nail art."}',
  duration = 120,
  image_url = '/images/services/nails/nails.jpg',
  is_active = true,
  sort_order = 3
WHERE name->>'en' = 'Nail Services' OR name->>'vi' = 'Dịch Vụ Nail';

-- Insert new categories if they don't exist
INSERT INTO categories (id, code, name, description, duration, image_url, is_active, sort_order, created_at)
SELECT 
  gen_random_uuid(),
  'eyelash',
  '{"en": "Eyelash Extensions", "vi": "Nối Mi"}',
  '{"en": "Enhance your eyes with our premium eyelash extensions. From classic to volume styles.", "vi": "Làm nổi bật đôi mắt của bạn với dịch vụ nối mi cao cấp. Từ kiểu classic đến volume."}',
  90,
  '/images/services/eyelash/animelash.jpg',
  true,
  1,
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name->>'en' = 'Eyelash Extensions' OR name->>'vi' = 'Nối Mi');

INSERT INTO categories (id, code, name, description, duration, image_url, is_active, sort_order, created_at)
SELECT 
  gen_random_uuid(),
  'eyebrow',
  '{"en": "Eyebrow Services", "vi": "Dịch Vụ Lông Mày"}',
  '{"en": "Perfect your brows with our professional eyebrow services including threading and tinting.", "vi": "Hoàn thiện lông mày với dịch vụ chuyên nghiệp bao gồm nhổ và nhuộm."}',
  60,
  '/images/services/eyebrow/taodang.jpg',
  true,
  2,
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name->>'en' = 'Eyebrow Services' OR name->>'vi' = 'Dịch Vụ Lông Mày');

INSERT INTO categories (id, code, name, description, duration, image_url, is_active, sort_order, created_at)
SELECT 
  gen_random_uuid(),
  'nails',
  '{"en": "Nail Services", "vi": "Dịch Vụ Nail"}',
  '{"en": "Beautiful nails with our comprehensive nail services including gel, acrylic, and nail art.", "vi": "Làm đẹp móng tay với dịch vụ nail toàn diện bao gồm gel, acrylic và nail art."}',
  120,
  '/images/services/nails/nails.jpg',
  true,
  3,
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name->>'en' = 'Nail Services' OR name->>'vi' = 'Dịch Vụ Nail');

-- Create function to get all active categories
CREATE OR REPLACE FUNCTION get_active_categories()
RETURNS TABLE (
  id UUID,
  code TEXT,
  name JSONB,
  description JSONB,
  duration INTEGER,
  image_url VARCHAR(500),
  is_active BOOLEAN,
  sort_order INTEGER,
  created_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    c.id,
    c.code,
    c.name,
    c.description,
    c.duration,
    c.image_url,
    c.is_active,
    c.sort_order,
    c.created_at
  FROM categories c
  WHERE c.is_active = true
  ORDER BY c.sort_order ASC, c.name->>'en' ASC;
END;
$$ LANGUAGE plpgsql;

-- Create function to get category by ID
CREATE OR REPLACE FUNCTION get_category_by_id(p_category_id UUID)
RETURNS TABLE (
  id UUID,
  code TEXT,
  name JSONB,
  description JSONB,
  duration INTEGER,
  image_url VARCHAR(500),
  is_active BOOLEAN,
  sort_order INTEGER,
  created_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    c.id,
    c.code,
    c.name,
    c.description,
    c.duration,
    c.image_url,
    c.is_active,
    c.sort_order,
    c.created_at
  FROM categories c
  WHERE c.id = p_category_id AND c.is_active = true;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- VERIFY THE UPDATES
-- ============================================================================

-- View all categories with new structure
SELECT 
  id,
  code,
  name,
  description,
  duration,
  image_url,
  is_active,
  sort_order,
  created_at
FROM categories 
ORDER BY sort_order ASC, name->>'en' ASC;

-- Test the functions
SELECT * FROM get_active_categories(); 