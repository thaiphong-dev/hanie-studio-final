-- Add is_active column to appointment_slots if not exists
ALTER TABLE appointment_slots ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

-- Function to create appointment slots for 3 months
CREATE OR REPLACE FUNCTION create_quarterly_appointment_slots(start_date DATE DEFAULT CURRENT_DATE)
RETURNS INTEGER AS $$
DECLARE
    working_session_record RECORD;
    v_current_time TIME;
    v_slot_time TIMESTAMP WITH TIME ZONE;
    slot_id UUID;
    v_max_bookings INTEGER;
    v_current_date DATE;
    end_date DATE;
    slots_created INTEGER := 0;
    total_slots INTEGER := 0;
BEGIN
    -- Calculate end date (3 months from start date)
    end_date := start_date + INTERVAL '3 months';
    v_current_date := start_date;
    
    -- Loop through all working sessions
    FOR working_session_record IN 
        SELECT id, start_time, end_time, max_bookings 
        FROM working_sessions 
        WHERE is_active = true
    LOOP
        -- Loop through each day for 3 months
        WHILE v_current_date < end_date LOOP
            -- Skip Sundays (day of week = 0)
            IF EXTRACT(DOW FROM v_current_date) != 0 THEN
                -- Start from the beginning of the working session
                v_current_time := working_session_record.start_time;
                v_max_bookings := working_session_record.max_bookings;
                
                -- Create slots for each hour within the working session
                WHILE v_current_time < working_session_record.end_time LOOP
                    -- Create timestamp for the slot
                    v_slot_time := (v_current_date || ' ' || v_current_time::text)::TIMESTAMP WITH TIME ZONE;
                    
                    -- Check if slot already exists for this time and working session
                    IF NOT EXISTS (
                        SELECT 1 FROM appointment_slots 
                        WHERE slot_time = v_slot_time 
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
                            is_active,
                            created_at,
                            updated_at
                        ) VALUES (
                            slot_id,
                            v_slot_time,
                            working_session_record.id,
                            0, -- No bookings initially
                            v_max_bookings,
                            true, -- Active by default
                            NOW(),
                            NOW()
                        );
                        
                        slots_created := slots_created + 1;
                    END IF;
                    
                    total_slots := total_slots + 1;
                    
                    -- Move to next hour
                    v_current_time := v_current_time + INTERVAL '1 hour';
                END LOOP;
            END IF;
            
            -- Move to next day
            v_current_date := v_current_date + INTERVAL '1 day';
        END LOOP;
        
        -- Reset v_current_date for next working session
        v_current_date := start_date;
    END LOOP;
    
    RAISE NOTICE 'Created % new slots out of % total slots for 3 months starting from %', slots_created, total_slots, start_date;
    
    RETURN slots_created;
END;
$$ LANGUAGE plpgsql;

-- Function to create slots for the next 3 months (quarterly)
CREATE OR REPLACE FUNCTION create_next_quarter_slots()
RETURNS INTEGER AS $$
DECLARE
    next_quarter_start DATE;
    slots_created INTEGER;
BEGIN
    -- Calculate next quarter start date
    next_quarter_start := DATE_TRUNC('quarter', CURRENT_DATE + INTERVAL '3 months');
    
    -- Create slots for the next quarter
    SELECT create_quarterly_appointment_slots(next_quarter_start) INTO slots_created;
    
    RAISE NOTICE 'Created % slots for next quarter starting from %', slots_created, next_quarter_start;
    
    RETURN slots_created;
END;
$$ LANGUAGE plpgsql;

-- Function to enable/disable slots for a specific date range
CREATE OR REPLACE FUNCTION toggle_slots_status(
    p_start_date DATE,
    p_end_date DATE,
    p_is_active BOOLEAN,
    p_working_session_ids UUID[] DEFAULT NULL
)
RETURNS INTEGER AS $$
DECLARE
    updated_rows INTEGER;
    session_filter TEXT := '';
BEGIN
    -- Build working session filter if provided
    IF p_working_session_ids IS NOT NULL AND array_length(p_working_session_ids, 1) > 0 THEN
        session_filter := 'AND working_session_id = ANY($4)';
    END IF;
    
    -- Update slots status
    EXECUTE format('
        UPDATE appointment_slots 
        SET 
            is_active = $3,
            updated_at = NOW()
        WHERE DATE(slot_time) BETWEEN $1 AND $2
        %s
    ', session_filter)
    USING p_start_date, p_end_date, p_is_active, p_working_session_ids;
    
    GET DIAGNOSTICS updated_rows = ROW_COUNT;
    
    RAISE NOTICE 'Updated % slots status to % for date range % to %', 
        updated_rows, 
        CASE WHEN p_is_active THEN 'active' ELSE 'inactive' END,
        p_start_date, 
        p_end_date;
    
    RETURN updated_rows;
END;
$$ LANGUAGE plpgsql;

-- Function to disable specific slots by ID
CREATE OR REPLACE FUNCTION disable_specific_slots(p_slot_ids UUID[])
RETURNS INTEGER AS $$
DECLARE
    updated_rows INTEGER;
BEGIN
    UPDATE appointment_slots 
    SET 
        is_active = false,
        updated_at = NOW()
    WHERE id = ANY(p_slot_ids);
    
    GET DIAGNOSTICS updated_rows = ROW_COUNT;
    
    RAISE NOTICE 'Disabled % slots', updated_rows;
    
    RETURN updated_rows;
END;
$$ LANGUAGE plpgsql;

-- Function to enable specific slots by ID
CREATE OR REPLACE FUNCTION enable_specific_slots(p_slot_ids UUID[])
RETURNS INTEGER AS $$
DECLARE
    updated_rows INTEGER;
BEGIN
    UPDATE appointment_slots 
    SET 
        is_active = true,
        updated_at = NOW()
    WHERE id = ANY(p_slot_ids);
    
    GET DIAGNOSTICS updated_rows = ROW_COUNT;
    
    RAISE NOTICE 'Enabled % slots', updated_rows;
    
    RETURN updated_rows;
END;
$$ LANGUAGE plpgsql;

-- Updated function to get available slots (includes is_active check)
CREATE OR REPLACE FUNCTION get_available_slots(target_date DATE DEFAULT CURRENT_DATE)
RETURNS TABLE (
    slot_id UUID,
    slot_time TIMESTAMP WITH TIME ZONE,
    working_session_id UUID,
    booked_slots INTEGER,
    max_bookings INTEGER,
    available_slots INTEGER,
    is_active BOOLEAN
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        slots.id as slot_id,
        slots.slot_time,
        slots.working_session_id,
        slots.booked_slots,
        slots.max_bookings,
        (slots.max_bookings - slots.booked_slots) as available_slots,
        slots.is_active
    FROM appointment_slots slots
    WHERE DATE(slots.slot_time) = target_date
    AND slots.is_active = true
    AND slots.booked_slots < slots.max_bookings
    AND slots.slot_time > (NOW() + INTERVAL '1 hour')  -- Exclude slots within the next hour
    ORDER BY slots.slot_time;
END;
$$ LANGUAGE plpgsql;

-- Function to get all slots for a date (including inactive ones)
CREATE OR REPLACE FUNCTION get_all_slots_for_date(target_date DATE DEFAULT CURRENT_DATE)
RETURNS TABLE (
    slot_id UUID,
    slot_time TIMESTAMP WITH TIME ZONE,
    working_session_id UUID,
    booked_slots INTEGER,
    max_bookings INTEGER,
    available_slots INTEGER,
    is_active BOOLEAN,
    status TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        slots.id as slot_id,
        slots.slot_time,
        slots.working_session_id,
        slots.booked_slots,
        slots.max_bookings,
        (slots.max_bookings - slots.booked_slots) as available_slots,
        slots.is_active,
        CASE 
            WHEN slots.is_active = false THEN 'disabled'
            WHEN slots.booked_slots >= slots.max_bookings THEN 'full'
            WHEN slots.slot_time <= (NOW() + INTERVAL '1 hour') THEN 'too_close'
            ELSE 'available'
        END as status
    FROM appointment_slots slots
    WHERE DATE(slots.slot_time) = target_date
    ORDER BY slots.slot_time;
END;
$$ LANGUAGE plpgsql;

-- Function to initialize the system with slots for the next 3 months
CREATE OR REPLACE FUNCTION initialize_appointment_slots()
RETURNS INTEGER AS $$
DECLARE
    slots_created INTEGER;
BEGIN
    -- Create slots for the next 3 months
    SELECT create_quarterly_appointment_slots(CURRENT_DATE) INTO slots_created;
    
    RAISE NOTICE 'Initialized appointment slots for the next 3 months. Created % slots', slots_created;
    
    RETURN slots_created;
END;
$$ LANGUAGE plpgsql;

-- Function to schedule quarterly slot creation (for cron jobs)
CREATE OR REPLACE FUNCTION schedule_quarterly_slot_creation()
RETURNS INTEGER AS $$
DECLARE
    next_quarter_start DATE;
    slots_created INTEGER;
BEGIN
    -- Calculate next quarter start date
    next_quarter_start := DATE_TRUNC('quarter', CURRENT_DATE + INTERVAL '3 months');
    
    -- Check if slots already exist for next quarter
    IF EXISTS (
        SELECT 1 FROM appointment_slots 
        WHERE DATE(slot_time) >= next_quarter_start
    ) THEN
        RAISE NOTICE 'Slots for next quarter already exist, skipping creation';
        RETURN 0;
    END IF;
    
    -- Create slots for the next quarter
    SELECT create_quarterly_appointment_slots(next_quarter_start) INTO slots_created;
    
    RAISE NOTICE 'Scheduled creation of % slots for next quarter starting from %', slots_created, next_quarter_start;
    
    RETURN slots_created;
END;
$$ LANGUAGE plpgsql;

-- Function to clean up old slots (older than 6 months)
CREATE OR REPLACE FUNCTION cleanup_old_appointment_slots()
RETURNS INTEGER AS $$
DECLARE
    deleted_count INTEGER;
BEGIN
    DELETE FROM appointment_slots 
    WHERE slot_time < (CURRENT_DATE - INTERVAL '6 months')
    AND booked_slots = 0; -- Only delete slots with no bookings
    
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    
    RAISE NOTICE 'Cleaned up % old appointment slots', deleted_count;
    
    RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;

-- Function to get slot statistics
CREATE OR REPLACE FUNCTION get_slot_statistics(start_date DATE DEFAULT CURRENT_DATE, end_date DATE DEFAULT CURRENT_DATE + INTERVAL '30 days')
RETURNS TABLE (
    total_slots INTEGER,
    active_slots INTEGER,
    inactive_slots INTEGER,
    booked_slots INTEGER,
    available_slots INTEGER,
    full_slots INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*) as total_slots,
        COUNT(*) FILTER (WHERE is_active = true) as active_slots,
        COUNT(*) FILTER (WHERE is_active = false) as inactive_slots,
        SUM(booked_slots) as booked_slots,
        SUM(max_bookings - booked_slots) FILTER (WHERE is_active = true AND booked_slots < max_bookings) as available_slots,
        COUNT(*) FILTER (WHERE booked_slots >= max_bookings) as full_slots
    FROM appointment_slots
    WHERE DATE(slot_time) BETWEEN start_date AND end_date;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- AUTOMATIC SLOT CREATION TRIGGERS AND MECHANISMS
-- ============================================================================

-- Function to automatically create slots for a specific date
CREATE OR REPLACE FUNCTION create_daily_slots_auto(target_date DATE DEFAULT CURRENT_DATE + INTERVAL '1 day')
RETURNS INTEGER AS $$
DECLARE
    working_session_record RECORD;
    v_current_time TIME;
    v_slot_time TIMESTAMP WITH TIME ZONE;
    slot_id UUID;
    v_max_bookings INTEGER;
    slots_created INTEGER := 0;
BEGIN
    -- Skip Sundays (day of week = 0)
    IF EXTRACT(DOW FROM target_date) = 0 THEN
        RAISE NOTICE 'Skipping Sunday: %', target_date;
        RETURN 0;
    END IF;
    
    -- Loop through all working sessions
    FOR working_session_record IN 
        SELECT id, start_time, end_time, max_bookings 
        FROM working_sessions 
        WHERE is_active = true
    LOOP
        -- Start from the beginning of the working session
        v_current_time := working_session_record.start_time;
        v_max_bookings := working_session_record.max_bookings;
        
        -- Create slots for each hour within the working session
        WHILE v_current_time < working_session_record.end_time LOOP
            -- Create timestamp for the slot
            v_slot_time := (target_date || ' ' || v_current_time::text)::TIMESTAMP WITH TIME ZONE;
            
            -- Check if slot already exists for this time and working session
            IF NOT EXISTS (
                SELECT 1 FROM appointment_slots 
                WHERE slot_time = v_slot_time 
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
                    is_active,
                    created_at,
                    updated_at
                ) VALUES (
                    slot_id,
                    v_slot_time,
                    working_session_record.id,
                    0, -- No bookings initially
                    v_max_bookings,
                    true, -- Active by default
                    NOW(),
                    NOW()
                );
                
                slots_created := slots_created + 1;
            END IF;
            
            -- Move to next hour
            v_current_time := v_current_time + INTERVAL '1 hour';
        END LOOP;
    END LOOP;
    
    RAISE NOTICE 'Auto-created % slots for date: %', slots_created, target_date;
    
    RETURN slots_created;
END;
$$ LANGUAGE plpgsql;

-- Function to check and create slots for the next 7 days (for daily cron)
CREATE OR REPLACE FUNCTION check_and_create_weekly_slots()
RETURNS INTEGER AS $$
DECLARE
    check_date DATE;
    total_slots_created INTEGER := 0;
    slots_created INTEGER;
BEGIN
    -- Check and create slots for the next 7 days
    FOR i IN 1..7 LOOP
        check_date := CURRENT_DATE + (i * INTERVAL '1 day');
        
        -- Check if slots exist for this date
        IF NOT EXISTS (
            SELECT 1 FROM appointment_slots 
            WHERE DATE(slot_time) = check_date
        ) THEN
            -- Create slots for this date
            SELECT create_daily_slots_auto(check_date) INTO slots_created;
            total_slots_created := total_slots_created + slots_created;
        END IF;
    END LOOP;
    
    RAISE NOTICE 'Weekly slot check completed. Created % total slots', total_slots_created;
    
    RETURN total_slots_created;
END;
$$ LANGUAGE plpgsql;

-- Function to check and create quarterly slots (for monthly cron)
CREATE OR REPLACE FUNCTION check_and_create_quarterly_slots()
RETURNS INTEGER AS $$
DECLARE
    next_quarter_start DATE;
    slots_created INTEGER;
BEGIN
    -- Calculate next quarter start date
    next_quarter_start := DATE_TRUNC('quarter', CURRENT_DATE + INTERVAL '3 months');
    
    -- Check if slots already exist for next quarter
    IF EXISTS (
        SELECT 1 FROM appointment_slots 
        WHERE DATE(slot_time) >= next_quarter_start
    ) THEN
        RAISE NOTICE 'Slots for next quarter already exist, skipping creation';
        RETURN 0;
    END IF;
    
    -- Create slots for the next quarter
    SELECT create_quarterly_appointment_slots(next_quarter_start) INTO slots_created;
    
    RAISE NOTICE 'Quarterly slot creation completed. Created % slots for next quarter', slots_created;
    
    RETURN slots_created;
END;
$$ LANGUAGE plpgsql;

-- Function to automatically disable past slots
CREATE OR REPLACE FUNCTION auto_disable_past_slots()
RETURNS INTEGER AS $$
DECLARE
    updated_rows INTEGER;
BEGIN
    UPDATE appointment_slots 
    SET 
        is_active = false,
        updated_at = NOW()
    WHERE slot_time < NOW()
    AND is_active = true;
    
    GET DIAGNOSTICS updated_rows = ROW_COUNT;
    
    RAISE NOTICE 'Auto-disabled % past slots', updated_rows;
    
    RETURN updated_rows;
END;
$$ LANGUAGE plpgsql;

-- Function to automatically disable full slots
CREATE OR REPLACE FUNCTION auto_disable_full_slots()
RETURNS INTEGER AS $$
DECLARE
    updated_rows INTEGER;
BEGIN
    UPDATE appointment_slots 
    SET 
        is_active = false,
        updated_at = NOW()
    WHERE booked_slots >= max_bookings
    AND is_active = true;
    
    GET DIAGNOSTICS updated_rows = ROW_COUNT;
    
    RAISE NOTICE 'Auto-disabled % full slots', updated_rows;
    
    RETURN updated_rows;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- TRIGGER FUNCTIONS
-- ============================================================================

-- Trigger function to automatically create slots when working sessions are added
CREATE OR REPLACE FUNCTION trigger_create_slots_on_working_session()
RETURNS TRIGGER AS $$
BEGIN
    -- If a new working session is added, create slots for the next 3 months
    IF TG_OP = 'INSERT' AND NEW.is_active = true THEN
        PERFORM create_quarterly_appointment_slots(CURRENT_DATE);
        RAISE NOTICE 'Trigger: Created slots for new working session: %', NEW.id;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger function to update slots when working sessions are modified
CREATE OR REPLACE FUNCTION trigger_update_slots_on_working_session()
RETURNS TRIGGER AS $$
BEGIN
    -- If working session is deactivated, disable related slots
    IF TG_OP = 'UPDATE' AND OLD.is_active = true AND NEW.is_active = false THEN
        UPDATE appointment_slots 
        SET 
            is_active = false,
            updated_at = NOW()
        WHERE working_session_id = NEW.id
        AND slot_time > NOW();
        
        RAISE NOTICE 'Trigger: Disabled future slots for deactivated working session: %', NEW.id;
    END IF;
    
    -- If working session is reactivated, enable related slots
    IF TG_OP = 'UPDATE' AND OLD.is_active = false AND NEW.is_active = true THEN
        UPDATE appointment_slots 
        SET 
            is_active = true,
            updated_at = NOW()
        WHERE working_session_id = NEW.id
        AND slot_time > NOW();
        
        RAISE NOTICE 'Trigger: Enabled future slots for reactivated working session: %', NEW.id;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- CREATE TRIGGERS
-- ============================================================================

-- Trigger to create slots when new working sessions are added
DROP TRIGGER IF EXISTS create_slots_on_working_session_insert ON working_sessions;
CREATE TRIGGER create_slots_on_working_session_insert
    AFTER INSERT ON working_sessions
    FOR EACH ROW
    EXECUTE FUNCTION trigger_create_slots_on_working_session();

-- Trigger to update slots when working sessions are modified
DROP TRIGGER IF EXISTS update_slots_on_working_session_update ON working_sessions;
CREATE TRIGGER update_slots_on_working_session_update
    AFTER UPDATE ON working_sessions
    FOR EACH ROW
    EXECUTE FUNCTION trigger_update_slots_on_working_session();

-- ============================================================================
-- CRON JOB FUNCTIONS (for Supabase Edge Functions or external cron)
-- ============================================================================

-- Function to run daily maintenance tasks
CREATE OR REPLACE FUNCTION run_daily_maintenance()
RETURNS JSONB AS $$
DECLARE
    result JSONB;
    past_slots_disabled INTEGER;
    full_slots_disabled INTEGER;
    old_slots_cleaned INTEGER;
BEGIN
    -- Disable past slots
    SELECT auto_disable_past_slots() INTO past_slots_disabled;
    
    -- Disable full slots
    SELECT auto_disable_full_slots() INTO full_slots_disabled;
    
    -- Clean up old slots (run once a week on Monday)
    IF EXTRACT(DOW FROM CURRENT_DATE) = 1 THEN -- Monday
        SELECT cleanup_old_appointment_slots() INTO old_slots_cleaned;
    ELSE
        old_slots_cleaned := 0;
    END IF;
    
    result := jsonb_build_object(
        'past_slots_disabled', past_slots_disabled,
        'full_slots_disabled', full_slots_disabled,
        'old_slots_cleaned', old_slots_cleaned,
        'timestamp', NOW()
    );
    
    RAISE NOTICE 'Daily maintenance completed: %', result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Function to run quarterly maintenance tasks (creates slots for next 3 months)
CREATE OR REPLACE FUNCTION run_quarterly_maintenance()
RETURNS JSONB AS $$
DECLARE
    result JSONB;
    quarterly_slots_created INTEGER;
BEGIN
    -- Create slots for next quarter (3 months)
    SELECT check_and_create_quarterly_slots() INTO quarterly_slots_created;
    
    result := jsonb_build_object(
        'quarterly_slots_created', quarterly_slots_created,
        'timestamp', NOW()
    );
    
    RAISE NOTICE 'Quarterly maintenance completed: %', result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- INITIALIZATION FUNCTION
-- ============================================================================

-- Function to set up the entire slot system
CREATE OR REPLACE FUNCTION setup_slot_system()
RETURNS JSONB AS $$
DECLARE
    result JSONB;
    initial_slots_created INTEGER;
    past_slots_disabled INTEGER;
    full_slots_disabled INTEGER;
BEGIN
    -- Create initial slots for next 3 months
    SELECT initialize_appointment_slots() INTO initial_slots_created;
    
    -- Disable past slots
    SELECT auto_disable_past_slots() INTO past_slots_disabled;
    
    -- Disable full slots
    SELECT auto_disable_full_slots() INTO full_slots_disabled;
    
    result := jsonb_build_object(
        'initial_slots_created', initial_slots_created,
        'past_slots_disabled', past_slots_disabled,
        'full_slots_disabled', full_slots_disabled,
        'setup_completed', true,
        'timestamp', NOW()
    );
    
    RAISE NOTICE 'Slot system setup completed: %', result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql; 