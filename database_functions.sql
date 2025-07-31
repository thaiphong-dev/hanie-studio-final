-- Function to automatically create appointment slots for a specific date
CREATE OR REPLACE FUNCTION create_daily_appointment_slots(target_date DATE DEFAULT CURRENT_DATE)
RETURNS VOID AS $$
DECLARE
    working_session_record RECORD;
    current_time TIME;
    slot_time TIMESTAMP WITH TIME ZONE;
    slot_id UUID;
    max_bookings INTEGER;
BEGIN
    -- Loop through all working sessions
    FOR working_session_record IN 
        SELECT id, start_time, end_time, max_bookings 
        FROM working_sessions 
        WHERE is_active = true
    LOOP
        -- Start from the beginning of the working session
        current_time := working_session_record.start_time;
        max_bookings := working_session_record.max_bookings;
        
        -- Create slots for each hour within the working session
        WHILE current_time < working_session_record.end_time LOOP
            -- Create timestamp for the slot
            slot_time := (target_date || ' ' || current_time::text)::TIMESTAMP WITH TIME ZONE;
            
            -- Check if slot already exists for this time and working session
            IF NOT EXISTS (
                SELECT 1 FROM appointment_slots 
                WHERE slot_time = slot_time 
                AND working_session_id = working_session_record.id
            ) THEN
                -- Generate new slot ID
                slot_id := gen_random_uuid();
                
                -- Insert the new slot
                INSERT INTO appointment_slots (
                    id,
                    slot_time,
                    working_session_id,
                    booked_slots,
                    max_bookings,
                    created_at,
                    updated_at
                ) VALUES (
                    slot_id,
                    slot_time,
                    working_session_record.id,
                    0, -- No bookings initially
                    max_bookings,
                    NOW(),
                    NOW()
                );
                
                RAISE NOTICE 'Created slot: % for working session: %', slot_time, working_session_record.id;
            ELSE
                RAISE NOTICE 'Slot already exists for: % in working session: %', slot_time, working_session_record.id;
            END IF;
            
            -- Move to next hour
            current_time := current_time + INTERVAL '1 hour';
        END LOOP;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Function to create slots for the next N days
CREATE OR REPLACE FUNCTION create_future_appointment_slots(days_ahead INTEGER DEFAULT 7)
RETURNS VOID AS $$
DECLARE
    current_date DATE := CURRENT_DATE;
    target_date DATE;
    i INTEGER;
BEGIN
    -- Create slots for the next N days
    FOR i IN 0..days_ahead LOOP
        target_date := current_date + (i * INTERVAL '1 day');
        
        -- Skip Sundays (day of week = 0)
        IF EXTRACT(DOW FROM target_date) != 0 THEN
            PERFORM create_daily_appointment_slots(target_date);
        END IF;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Function to clean up old slots (older than 30 days)
CREATE OR REPLACE FUNCTION cleanup_old_appointment_slots()
RETURNS INTEGER AS $$
DECLARE
    deleted_count INTEGER;
BEGIN
    DELETE FROM appointment_slots 
    WHERE slot_time < (CURRENT_DATE - INTERVAL '30 days')
    AND booked_slots = 0; -- Only delete slots with no bookings
    
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    
    RAISE NOTICE 'Cleaned up % old appointment slots', deleted_count;
    
    RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;

-- Function to get available slots for a specific date
CREATE OR REPLACE FUNCTION get_available_slots(target_date DATE DEFAULT CURRENT_DATE)
RETURNS TABLE (
    slot_id UUID,
    slot_time TIMESTAMP WITH TIME ZONE,
    working_session_id UUID,
    booked_slots INTEGER,
    max_bookings INTEGER,
    available_slots INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        as.id as slot_id,
        as.slot_time,
        as.working_session_id,
        as.booked_slots,
        as.max_bookings,
        (as.max_bookings - as.booked_slots) as available_slots
    FROM appointment_slots as
    WHERE DATE(as.slot_time) = target_date
    AND as.booked_slots < as.max_bookings
    ORDER BY as.slot_time;
END;
$$ LANGUAGE plpgsql;

-- Function to validate and book a slot
CREATE OR REPLACE FUNCTION book_appointment_slot(
    p_slot_id UUID,
    p_category_id UUID
)
RETURNS BOOLEAN AS $$
DECLARE
    slot_record RECORD;
    updated_rows INTEGER;
BEGIN
    -- Get slot information
    SELECT * INTO slot_record 
    FROM appointment_slots 
    WHERE id = p_slot_id;
    
    -- Check if slot exists
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Slot not found: %', p_slot_id;
    END IF;
    
    -- Check if slot is available
    IF slot_record.booked_slots >= slot_record.max_bookings THEN
        RAISE EXCEPTION 'Slot is full: %', p_slot_id;
    END IF;
    
    -- Try to book the slot (atomic operation)
    UPDATE appointment_slots
    SET 
        booked_slots = booked_slots + 1,
        updated_at = NOW()
    WHERE id = p_slot_id
    AND booked_slots < max_bookings;
    
    GET DIAGNOSTICS updated_rows = ROW_COUNT;
    
    IF updated_rows = 0 THEN
        RAISE EXCEPTION 'Failed to book slot: % - slot may have been booked by another user', p_slot_id;
    END IF;
    
    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;

-- Trigger function to automatically create slots for tomorrow
CREATE OR REPLACE FUNCTION trigger_create_tomorrow_slots()
RETURNS TRIGGER AS $$
BEGIN
    -- Create slots for tomorrow
    PERFORM create_daily_appointment_slots(CURRENT_DATE + INTERVAL '1 day');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create a trigger that runs daily to create tomorrow's slots
-- Note: This would need to be set up with a cron job or similar scheduler
-- For now, we'll create a manual trigger that can be called

-- Function to initialize the system with slots for the next week
CREATE OR REPLACE FUNCTION initialize_appointment_slots()
RETURNS VOID AS $$
BEGIN
    -- Create slots for the next 7 days
    PERFORM create_future_appointment_slots(7);
    
    RAISE NOTICE 'Initialized appointment slots for the next 7 days';
END;
$$ LANGUAGE plpgsql;

-- Function to get working hours from settings (if you want to use settings table)
CREATE OR REPLACE FUNCTION get_working_hours_from_settings()
RETURNS TABLE (
    start_time TIME,
    end_time TIME
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        (value->>'start_time')::TIME as start_time,
        (value->>'end_time')::TIME as end_time
    FROM settings 
    WHERE key = 'working_hours';
END;
$$ LANGUAGE plpgsql;

-- Function to update working hours in settings
CREATE OR REPLACE FUNCTION update_working_hours(
    p_start_time TIME,
    p_end_time TIME
)
RETURNS VOID AS $$
BEGIN
    INSERT INTO settings (key, value, updated_at)
    VALUES (
        'working_hours',
        jsonb_build_object(
            'start_time', p_start_time::text,
            'end_time', p_end_time::text
        ),
        NOW()
    )
    ON CONFLICT (key) 
    DO UPDATE SET 
        value = jsonb_build_object(
            'start_time', p_start_time::text,
            'end_time', p_end_time::text
        ),
        updated_at = NOW();
END;
$$ LANGUAGE plpgsql; 