# Hướng dẫn Setup Hệ thống Tự động Tạo Slot (Cập nhật)

## Tổng quan

Hệ thống này tự động tạo appointment slots cho 3 tháng một lần dựa trên working sessions và cấu hình trong database. Mỗi slot cách nhau 1 giờ và được tạo tự động cho các ngày trong tương lai. Hệ thống cũng hỗ trợ enable/disable slots.

## Các Function chính

### 1. `create_quarterly_appointment_slots(start_date)`
- Tạo slots cho 3 tháng từ ngày bắt đầu
- Dựa trên working sessions trong bảng `working_sessions`
- Mỗi slot cách nhau 1 giờ
- Tự động bỏ qua Chủ nhật

### 2. `create_next_quarter_slots()`
- Tạo slots cho quý tiếp theo
- Tự động tính toán ngày bắt đầu quý tiếp theo

### 3. `toggle_slots_status(start_date, end_date, is_active)`
- Enable/disable slots theo khoảng thời gian
- Có thể filter theo working session

### 4. `enable_specific_slots(slot_ids)` / `disable_specific_slots(slot_ids)`
- Enable/disable các slot cụ thể theo ID

## Setup Database

### Bước 1: Thêm cột is_active vào appointment_slots

```sql
-- Thêm cột is_active nếu chưa có
ALTER TABLE appointment_slots ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;
```

### Bước 2: Tạo Working Sessions

```sql
-- Tạo ca làm việc sáng (9:00 - 12:00)
INSERT INTO working_sessions (start_time, end_time, max_bookings) 
VALUES ('09:00', '12:00', 3);

-- Tạo ca làm việc chiều (13:00 - 18:00)
INSERT INTO working_sessions (start_time, end_time, max_bookings) 
VALUES ('13:00', '18:00', 3);

-- Tạo ca làm việc tối (18:00 - 21:00)
INSERT INTO working_sessions (start_time, end_time, max_bookings) 
VALUES ('18:00', '21:00', 2);
```

### Bước 3: Tạo Appointment Statuses

```sql
-- Tạo các trạng thái appointment
INSERT INTO appointment_statuses (status_code, status_name) VALUES
('pending', 'Chờ xác nhận'),
('confirmed', 'Đã xác nhận'),
('completed', 'Hoàn thành'),
('cancelled', 'Đã hủy');
```

### Bước 4: Tạo Categories

```sql
-- Tạo các danh mục dịch vụ
INSERT INTO categories (code, name) VALUES
('eyelash', '{"en": "Eyelash Extensions", "vi": "Nối Mi"}'),
('nails', '{"en": "Nail Services", "vi": "Dịch Vụ Móng"}'),
('eyebrow', '{"en": "Eyebrow Styling", "vi": "Tạo Dáng Chân Mày"}');
```

### Bước 5: Khởi tạo Slots cho 3 tháng đầu tiên

```sql
-- Chạy function khởi tạo để tạo slots cho 3 tháng đầu tiên
SELECT initialize_appointment_slots();
```

## Cách sử dụng

### 1. Tạo slots cho 3 tháng từ ngày hôm nay
```sql
SELECT create_quarterly_appointment_slots(CURRENT_DATE);
```

### 2. Tạo slots cho quý tiếp theo
```sql
SELECT create_next_quarter_slots();
```

### 3. Xem slots có sẵn cho ngày hôm nay
```sql
SELECT * FROM get_available_slots(CURRENT_DATE);
```

### 4. Xem tất cả slots (bao gồm inactive) cho ngày hôm nay
```sql
SELECT * FROM get_all_slots_for_date(CURRENT_DATE);
```

### 5. Enable/disable slots theo khoảng thời gian
```sql
-- Disable slots từ 2024-01-15 đến 2024-01-20
SELECT toggle_slots_status('2024-01-15', '2024-01-20', false);

-- Enable slots từ 2024-01-15 đến 2024-01-20
SELECT toggle_slots_status('2024-01-15', '2024-01-20', true);
```

### 6. Enable/disable slots cụ thể
```sql
-- Disable các slot cụ thể
SELECT disable_specific_slots(ARRAY['slot-uuid-1', 'slot-uuid-2']);

-- Enable các slot cụ thể
SELECT enable_specific_slots(ARRAY['slot-uuid-1', 'slot-uuid-2']);
```

### 7. Tạo booking với validation mới
```sql
SELECT create_appointment_fixed(
    'user-uuid-here',
    NULL,
    '[
        {"slot_id": "slot-uuid-here", "category_id": "category-uuid-here"}
    ]'::jsonb
);
```

### 8. Validate slot trước khi booking
```sql
SELECT * FROM validate_slot_for_booking('slot-uuid-here');
```

## API Endpoints

### 1. Tạo booking
```typescript
POST /api/booking/create
{
  "user_id": "uuid",
  "details": [
    {"slot_id": "uuid", "category_id": "uuid"}
  ]
}
```

### 2. Lấy slots có sẵn
```typescript
GET /api/booking/slots?date=2024-01-15
GET /api/booking/slots?date=2024-01-15&include_inactive=true
```

### 3. Validate slot
```typescript
POST /api/booking/slots/validate
{
  "slot_id": "uuid"
}
```

### 4. Enable/disable slots
```typescript
POST /api/booking/slots/toggle
{
  "start_date": "2024-01-15",
  "end_date": "2024-01-20",
  "is_active": false
}

// Hoặc disable slots cụ thể
{
  "slot_ids": ["uuid1", "uuid2"],
  "is_active": false
}
```

### 5. Tạo slots mới
```typescript
POST /api/booking/slots/create
{
  "create_next_quarter": true
}

// Hoặc tạo từ ngày cụ thể
{
  "start_date": "2024-04-01"
}
```

### 6. Lấy thống kê slots
```typescript
GET /api/booking/slots/statistics?start_date=2024-01-01&end_date=2024-01-31
```

## Tự động hóa

### Option 1: Sử dụng Supabase Edge Functions (Khuyến nghị)

Tạo một Edge Function chạy hàng tháng để tạo slots cho quý tiếp theo:

```typescript
// supabase/functions/create-quarterly-slots/index.ts
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
)

Deno.serve(async (req) => {
  try {
    // Tạo slots cho quý tiếp theo
    const { data, error } = await supabase.rpc('create_next_quarter_slots')
    
    if (error) throw error
    
    return new Response(JSON.stringify({ 
      success: true, 
      message: `Created ${data} slots for next quarter` 
    }), {
      headers: { 'Content-Type': 'application/json' },
      status: 200
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { 'Content-Type': 'application/json' },
      status: 500
    })
  }
})
```

### Option 2: Sử dụng Cron Job

Tạo một cron job chạy hàng tháng:

```bash
# Thêm vào crontab - chạy vào ngày 1 hàng tháng lúc 00:01
1 0 1 * * curl -X POST https://your-project.supabase.co/functions/v1/create-quarterly-slots
```

### Option 3: Sử dụng Database Triggers

Tạo trigger để tự động tạo slots khi cần:

```sql
-- Trigger để tạo slots cho quý tiếp theo khi có booking đầu tiên trong quý
CREATE OR REPLACE FUNCTION trigger_create_next_quarter_slots_on_booking()
RETURNS TRIGGER AS $$
BEGIN
    -- Kiểm tra xem đã có slots cho quý tiếp theo chưa
    IF NOT EXISTS (
        SELECT 1 FROM appointment_slots 
        WHERE DATE(slot_time) >= DATE_TRUNC('quarter', CURRENT_DATE + INTERVAL '3 months')
    ) THEN
        -- Tạo slots cho quý tiếp theo
        PERFORM create_next_quarter_slots();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER create_next_quarter_slots_trigger
    AFTER INSERT ON appointments
    FOR EACH ROW
    EXECUTE FUNCTION trigger_create_next_quarter_slots_on_booking();
```

## Monitoring và Maintenance

### 1. Kiểm tra slots hàng tháng
```sql
-- Xem số lượng slots đã tạo cho tháng hiện tại
SELECT COUNT(*) as slots_created_this_month 
FROM appointment_slots 
WHERE DATE_TRUNC('month', slot_time) = DATE_TRUNC('month', CURRENT_DATE);

-- Xem slots có sẵn cho tháng tiếp theo
SELECT COUNT(*) as available_slots_next_month 
FROM appointment_slots 
WHERE DATE_TRUNC('month', slot_time) = DATE_TRUNC('month', CURRENT_DATE + INTERVAL '1 month')
AND is_active = true
AND booked_slots < max_bookings;
```

### 2. Cleanup old slots
```sql
-- Xóa slots cũ (6 tháng trước) không có booking
SELECT cleanup_old_appointment_slots();
```

### 3. Kiểm tra thống kê slots
```sql
-- Xem thống kê slots cho tháng hiện tại
SELECT * FROM get_slot_statistics(
  DATE_TRUNC('month', CURRENT_DATE),
  DATE_TRUNC('month', CURRENT_DATE + INTERVAL '1 month') - INTERVAL '1 day'
);
```

## Troubleshooting

### Lỗi thường gặp

1. **Không có slots cho quý tiếp theo**
   - Chạy: `SELECT create_next_quarter_slots();`

2. **Slot đã đầy**
   - Kiểm tra `max_bookings` trong `working_sessions`
   - Tăng `max_bookings` nếu cần

3. **Slot bị disable**
   - Kiểm tra `is_active` trong `appointment_slots`
   - Enable slot: `SELECT enable_specific_slots(ARRAY['slot-uuid']);`

4. **Không tạo được booking**
   - Kiểm tra slot có tồn tại không
   - Kiểm tra slot có active không
   - Kiểm tra slot có trong tương lai không
   - Kiểm tra user có active không

### Logs và Debug

```sql
-- Bật logging để debug
SET log_statement = 'all';
SET log_min_messages = 'notice';

-- Xem logs
SELECT * FROM pg_stat_activity WHERE query LIKE '%create_quarterly_appointment_slots%';
```

## So sánh với hệ thống cũ

| Tính năng | Hệ thống cũ | Hệ thống mới |
|-----------|-------------|--------------|
| Tạo slots | Hàng ngày | Hàng quý (3 tháng) |
| Validation | Cơ bản | Nâng cao (is_active, future check) |
| Enable/Disable | Không có | Có |
| Slot status | Chỉ available/full | Available/full/disabled |
| Performance | Tạo nhiều slots nhỏ | Tạo ít slots lớn |
| Maintenance | Phức tạp | Đơn giản hơn |

## Migration từ hệ thống cũ

1. **Chạy migration script:**
```sql
-- Thêm cột is_active
ALTER TABLE appointment_slots ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

-- Cập nhật tất cả slots hiện tại thành active
UPDATE appointment_slots SET is_active = true WHERE is_active IS NULL;
```

2. **Cập nhật API calls:**
- Thay `create_appointment` bằng `create_appointment_fixed`
- Thay `get_available_slots` bằng `get_all_slots_for_date` nếu cần xem cả inactive slots

3. **Cập nhật frontend:**
- Xử lý thêm trường `is_active` và `status` trong slot data
- Hiển thị visual indicators cho disabled slots 