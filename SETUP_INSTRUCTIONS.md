# Hướng dẫn Setup Hệ thống Tự động Tạo Slot

## Tổng quan

Hệ thống này tự động tạo appointment slots hàng ngày dựa trên working sessions và cấu hình trong database. Mỗi slot cách nhau 1 giờ và được tạo tự động cho các ngày trong tương lai.

## Các Function chính

### 1. `create_daily_appointment_slots(target_date)`
- Tạo slots cho một ngày cụ thể
- Dựa trên working sessions trong bảng `working_sessions`
- Mỗi slot cách nhau 1 giờ

### 2. `create_future_appointment_slots(days_ahead)`
- Tạo slots cho nhiều ngày trong tương lai
- Mặc định tạo cho 7 ngày tiếp theo
- Tự động bỏ qua Chủ nhật

### 3. `initialize_appointment_slots()`
- Khởi tạo hệ thống với slots cho tuần đầu tiên
- Chạy một lần khi setup hệ thống

## Setup Database

### Bước 1: Tạo Working Sessions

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

### Bước 2: Tạo Appointment Statuses

```sql
-- Tạo các trạng thái appointment
INSERT INTO appointment_statuses (status_code, status_name) VALUES
('pending', 'Chờ xác nhận'),
('confirmed', 'Đã xác nhận'),
('completed', 'Hoàn thành'),
('cancelled', 'Đã hủy');
```

### Bước 3: Tạo Categories

```sql
-- Tạo các danh mục dịch vụ
INSERT INTO categories (code, name) VALUES
('eyelash', '{"en": "Eyelash Extensions", "vi": "Nối Mi"}'),
('nails', '{"en": "Nail Services", "vi": "Dịch Vụ Móng"}'),
('eyebrow', '{"en": "Eyebrow Styling", "vi": "Tạo Dáng Chân Mày"}');
```

### Bước 4: Khởi tạo Slots

```sql
-- Chạy function khởi tạo để tạo slots cho tuần đầu tiên
SELECT initialize_appointment_slots();
```

## Cách sử dụng

### 1. Tạo slots cho ngày hôm nay
```sql
SELECT create_daily_appointment_slots(CURRENT_DATE);
```

### 2. Tạo slots cho ngày mai
```sql
SELECT create_daily_appointment_slots(CURRENT_DATE + INTERVAL '1 day');
```

### 3. Tạo slots cho 7 ngày tới
```sql
SELECT create_future_appointment_slots(7);
```

### 4. Xem slots có sẵn cho ngày hôm nay
```sql
SELECT * FROM get_available_slots(CURRENT_DATE);
```

### 5. Tạo booking
```sql
SELECT create_appointment(
    'user-uuid-here',
    NULL,
    '[
        {"slot_id": "slot-uuid-here", "category_id": "category-uuid-here"}
    ]'::jsonb
);
```

## Tự động hóa

### Option 1: Sử dụng Supabase Edge Functions (Khuyến nghị)

Tạo một Edge Function chạy hàng ngày:

```typescript
// supabase/functions/create-daily-slots/index.ts
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
)

Deno.serve(async (req) => {
  try {
    // Tạo slots cho ngày mai
    const { data, error } = await supabase.rpc('create_daily_appointment_slots', {
      target_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    })
    
    if (error) throw error
    
    return new Response(JSON.stringify({ success: true, message: 'Slots created successfully' }), {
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

Tạo một cron job chạy hàng ngày lúc 00:01:

```bash
# Thêm vào crontab
1 0 * * * curl -X POST https://your-project.supabase.co/functions/v1/create-daily-slots
```

### Option 3: Sử dụng Database Triggers

Tạo trigger để tự động tạo slots khi có booking:

```sql
-- Trigger để tạo slots cho ngày mai khi có booking đầu tiên trong ngày
CREATE OR REPLACE FUNCTION trigger_create_tomorrow_slots_on_booking()
RETURNS TRIGGER AS $$
BEGIN
    -- Kiểm tra xem đã có slots cho ngày mai chưa
    IF NOT EXISTS (
        SELECT 1 FROM appointment_slots 
        WHERE DATE(slot_time) = CURRENT_DATE + INTERVAL '1 day'
    ) THEN
        -- Tạo slots cho ngày mai
        PERFORM create_daily_appointment_slots(CURRENT_DATE + INTERVAL '1 day');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER create_tomorrow_slots_trigger
    AFTER INSERT ON appointments
    FOR EACH ROW
    EXECUTE FUNCTION trigger_create_tomorrow_slots_on_booking();
```

## API Integration

### Cập nhật API booking để sử dụng function mới

```typescript
// src/pages/api/booking/create/index.ts
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return sendApiResponse(res, apiResponses.methodNotAllowed());
  }

  try {
    const { user_id, booking_group_id, details } = req.body;

    // Validate input
    if (!user_id || !details || !Array.isArray(details)) {
      return sendApiResponse(res, apiResponses.badRequest("Invalid input data"));
    }

    // Call the new stored procedure
    const { data, error } = await supabase.rpc('create_appointment', {
      p_user_id: user_id,
      p_booking_group_id: booking_group_id,
      p_details: details
    });

    if (error) {
      return sendApiResponse(res, apiResponses.serverError(error.message));
    }

    return sendApiResponse(res, {
      success: true,
      data: { appointment_id: data },
      message: "Appointment created successfully"
    });
  } catch (error) {
    return sendApiResponse(res, apiResponses.serverError("Internal server error"));
  }
}
```

## Monitoring và Maintenance

### 1. Kiểm tra slots hàng ngày
```sql
-- Xem số lượng slots đã tạo cho ngày hôm nay
SELECT COUNT(*) as slots_created_today 
FROM appointment_slots 
WHERE DATE(slot_time) = CURRENT_DATE;

-- Xem slots có sẵn cho ngày mai
SELECT COUNT(*) as available_slots_tomorrow 
FROM appointment_slots 
WHERE DATE(slot_time) = CURRENT_DATE + INTERVAL '1 day'
AND booked_slots < max_bookings;
```

### 2. Cleanup old slots
```sql
-- Xóa slots cũ (30 ngày trước) không có booking
SELECT cleanup_old_appointment_slots();
```

### 3. Kiểm tra working sessions
```sql
-- Xem tất cả working sessions
SELECT * FROM working_sessions WHERE is_active = true;
```

## Troubleshooting

### Lỗi thường gặp

1. **Không có slots cho ngày mai**
   - Chạy: `SELECT create_daily_appointment_slots(CURRENT_DATE + INTERVAL '1 day');`

2. **Slot đã đầy**
   - Kiểm tra `max_bookings` trong `working_sessions`
   - Tăng `max_bookings` nếu cần

3. **Không tạo được booking**
   - Kiểm tra slot có tồn tại không
   - Kiểm tra slot có trong tương lai không
   - Kiểm tra user có active không

### Logs và Debug

```sql
-- Bật logging để debug
SET log_statement = 'all';
SET log_min_messages = 'notice';

-- Xem logs
SELECT * FROM pg_stat_activity WHERE query LIKE '%create_daily_appointment_slots%';
``` 