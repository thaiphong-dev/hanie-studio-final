-- ============================================================================
-- SAMPLE DATA FOR WORKING_SESSIONS TABLE
-- ============================================================================

-- Clear existing data (if any)
DELETE FROM working_sessions;

-- Insert sample working sessions
INSERT INTO working_sessions (id, start_time, end_time, max_bookings, is_active, created_at, updated_at) VALUES
-- Ca sáng: 9h-12h, tối đa 3 booking/slot
(gen_random_uuid(), '09:00', '12:00', 3, true, NOW(), NOW()),

-- Ca chiều: 13h-18h, tối đa 2 booking/slot  
(gen_random_uuid(), '13:00', '18:00', 2, true, NOW(), NOW()),

-- Ca tối: 19h-21h, tối đa 1 booking/slot (ca đặc biệt)
(gen_random_uuid(), '19:00', '21:00', 1, true, NOW(), NOW());

-- ============================================================================
-- VERIFY THE DATA
-- ============================================================================

-- View all working sessions
SELECT 
    id,
    start_time,
    end_time,
    max_bookings,
    is_active,
    created_at
FROM working_sessions 
ORDER BY start_time;

-- ============================================================================
-- TEST SLOT CREATION
-- ============================================================================

-- Test creating slots for today
SELECT create_quarterly_appointment_slots(CURRENT_DATE);

-- View created slots for today
SELECT 
    slot_time,
    working_session_id,
    booked_slots,
    max_bookings,
    is_active
FROM appointment_slots 
WHERE DATE(slot_time) = CURRENT_DATE
ORDER BY slot_time;

-- ============================================================================
-- EXPLANATION
-- ============================================================================

/*
CÁCH HOẠT ĐỘNG:

1. Ca sáng (9h-12h, max 3 booking):
   - Tạo slot: 9:00, 10:00, 11:00
   - Mỗi slot có thể book tối đa 3 khách

2. Ca chiều (13h-18h, max 2 booking):
   - Tạo slot: 13:00, 14:00, 15:00, 16:00, 17:00
   - Mỗi slot có thể book tối đa 2 khách

3. Ca tối (19h-21h, max 1 booking):
   - Tạo slot: 19:00, 20:00
   - Mỗi slot chỉ có thể book 1 khách

TỔNG CỘNG: 10 slot/ngày (trừ Chủ nhật)
*/ 