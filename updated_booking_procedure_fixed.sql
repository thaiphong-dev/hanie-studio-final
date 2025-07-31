-- Updated booking stored procedure that works with the new slot system and includes is_active validation
CREATE OR REPLACE FUNCTION create_appointment_fixed(
    p_user_id UUID,
    p_booking_group_id UUID DEFAULT NULL,
    p_details JSONB DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
    v_appointment_id UUID := gen_random_uuid();
    detail JSONB;
    v_slot_id UUID;
    v_category_id UUID;
    v_slot_record RECORD;
    v_working_session_record RECORD;
    v_updated_rows INTEGER;
BEGIN
    -- Validate input parameters
    IF p_user_id IS NULL THEN
        RAISE EXCEPTION 'User ID is required';
    END IF;
    
    IF p_details IS NULL OR jsonb_array_length(p_details) = 0 THEN
        RAISE EXCEPTION 'At least one service detail is required';
    END IF;
    
    -- Validate user exists and is active
    IF NOT EXISTS (SELECT 1 FROM users WHERE id = p_user_id AND is_active = true) THEN
        RAISE EXCEPTION 'User not found or inactive';
    END IF;
    
    -- Insert appointment
    INSERT INTO appointments(id, user_id, booking_group_id, status_id)
    VALUES (
        v_appointment_id,
        p_user_id,
        p_booking_group_id,
        1 -- pending status
    );
    
    -- Process each detail
    FOR detail IN SELECT * FROM jsonb_array_elements(p_details) LOOP
        -- Extract slot and category IDs
        v_slot_id := (detail ->> 'slot_id')::UUID;
        v_category_id := (detail ->> 'category_id')::UUID;
        
        -- Validate slot exists, is active, and is available
        SELECT * INTO v_slot_record 
        FROM appointment_slots 
        WHERE id = v_slot_id;
        
        IF NOT FOUND THEN
            RAISE EXCEPTION 'Slot not found: %', v_slot_id;
        END IF;
        
        -- Check if slot is active
        IF v_slot_record.is_active = false THEN
            RAISE EXCEPTION 'Slot % is disabled and cannot be booked', v_slot_id;
        END IF;
        
        -- Check if slot is in the future (at least 1 hour from now to allow booking)
        IF v_slot_record.slot_time <= (NOW() + INTERVAL '1 hour') THEN
            RAISE EXCEPTION 'Cannot book slot within the next hour. Slot time: %, Current time: %', 
                v_slot_record.slot_time, NOW();
        END IF;
        
        -- Get working session info
        SELECT * INTO v_working_session_record 
        FROM working_sessions 
        WHERE id = v_slot_record.working_session_id;
        
        IF NOT FOUND THEN
            RAISE EXCEPTION 'Working session not found for slot: %', v_slot_id;
        END IF;
        
        -- Validate category exists
        IF NOT EXISTS (SELECT 1 FROM categories WHERE id = v_category_id) THEN
            RAISE EXCEPTION 'Category not found: %', v_category_id;
        END IF;
        
        -- Check if slot is already full
        IF v_slot_record.booked_slots >= v_working_session_record.max_bookings THEN
            RAISE EXCEPTION 'Slot % is full. Current bookings: %, Max bookings: %', 
                v_slot_id, v_slot_record.booked_slots, v_working_session_record.max_bookings;
        END IF;
        
        -- Try to book the slot (atomic operation with additional checks)
        UPDATE appointment_slots
        SET 
            booked_slots = booked_slots + 1,
            updated_at = NOW()
        WHERE id = v_slot_id
        AND is_active = true
        AND booked_slots < v_working_session_record.max_bookings;
        
        GET DIAGNOSTICS v_updated_rows = ROW_COUNT;
        
        IF v_updated_rows = 0 THEN
            RAISE EXCEPTION 'Failed to book slot %. Slot may be disabled, full, or booked by another user', v_slot_id;
        END IF;
        
        -- Insert appointment detail
        INSERT INTO appointment_details(appointment_id, category_id, slot_id)
        VALUES (
            v_appointment_id,
            v_category_id,
            v_slot_id
        );
        
        RAISE NOTICE 'Successfully booked slot % for appointment %', v_slot_id, v_appointment_id;
    END LOOP;
    
    RETURN v_appointment_id;
EXCEPTION
    WHEN OTHERS THEN
        -- Rollback the appointment creation if any error occurs
        DELETE FROM appointments WHERE id = v_appointment_id;
        RAISE;
END;
$$ LANGUAGE plpgsql;

-- Function to cancel an appointment and free up slots
CREATE OR REPLACE FUNCTION cancel_appointment_fixed(p_appointment_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
    v_appointment_record RECORD;
    v_detail_record RECORD;
    updated_rows INTEGER;
BEGIN
    -- Get appointment information
    SELECT * INTO v_appointment_record 
    FROM appointments 
    WHERE id = p_appointment_id;
    
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Appointment not found: %', p_appointment_id;
    END IF;
    
    -- Check if appointment can be cancelled (not completed)
    IF v_appointment_record.status_id = 3 THEN -- Assuming 3 is completed status
        RAISE EXCEPTION 'Cannot cancel completed appointment';
    END IF;
    
    -- Free up slots for each detail
    FOR v_detail_record IN 
        SELECT slot_id 
        FROM appointment_details 
        WHERE appointment_id = p_appointment_id
    LOOP
        -- Decrease booked slots
        UPDATE appointment_slots
        SET 
            booked_slots = GREATEST(booked_slots - 1, 0),
            updated_at = NOW()
        WHERE id = v_detail_record.slot_id;
        
        GET DIAGNOSTICS updated_rows = ROW_COUNT;
        
        IF updated_rows = 0 THEN
            RAISE WARNING 'Failed to update slot: %', v_detail_record.slot_id;
        END IF;
    END LOOP;
    
    -- Update appointment status to cancelled (assuming 4 is cancelled status)
    UPDATE appointments
    SET 
        status_id = 4,
        updated_at = NOW()
    WHERE id = p_appointment_id;
    
    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;

-- Function to get appointment details with slot information (updated)
CREATE OR REPLACE FUNCTION get_appointment_details_fixed(p_appointment_id UUID)
RETURNS TABLE (
    appointment_id UUID,
    user_id UUID,
    status_id INTEGER,
    slot_id UUID,
    slot_time TIMESTAMP WITH TIME ZONE,
    category_id UUID,
    category_name JSONB,
    slot_status TEXT,
    created_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        a.id as appointment_id,
        a.user_id,
        a.status_id,
        ad.slot_id,
        slots.slot_time,
        ad.category_id,
        c.name as category_name,
        CASE 
            WHEN slots.is_active = false THEN 'disabled'
            WHEN slots.booked_slots >= slots.max_bookings THEN 'full'
            ELSE 'available'
        END as slot_status,
        a.created_at
    FROM appointments a
    JOIN appointment_details ad ON a.id = ad.appointment_id
    JOIN appointment_slots slots ON ad.slot_id = slots.id
    JOIN categories c ON ad.category_id = c.id
    WHERE a.id = p_appointment_id
    ORDER BY slots.slot_time;
END;
$$ LANGUAGE plpgsql;

-- Function to get user's appointments (updated)
CREATE OR REPLACE FUNCTION get_user_appointments_fixed(p_user_id UUID)
RETURNS TABLE (
    appointment_id UUID,
    status_id INTEGER,
    status_name TEXT,
    slot_time TIMESTAMP WITH TIME ZONE,
    category_name JSONB,
    slot_status TEXT,
    created_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
    RETURN QUERY
    SELECT DISTINCT
        a.id as appointment_id,
        a.status_id,
        ast.status_name,
        slots.slot_time,
        c.name as category_name,
        CASE 
            WHEN slots.is_active = false THEN 'disabled'
            WHEN slots.booked_slots >= slots.max_bookings THEN 'full'
            ELSE 'available'
        END as slot_status,
        a.created_at
    FROM appointments a
    JOIN appointment_details ad ON a.id = ad.appointment_id
    JOIN appointment_slots slots ON ad.slot_id = slots.id
    JOIN categories c ON ad.category_id = c.id
    JOIN appointment_statuses ast ON a.status_id = ast.id
    WHERE a.user_id = p_user_id
    ORDER BY slots.slot_time DESC;
END;
$$ LANGUAGE plpgsql;

-- Function to validate slot before booking (for frontend validation)
CREATE OR REPLACE FUNCTION validate_slot_for_booking(p_slot_id UUID)
RETURNS TABLE (
    is_valid BOOLEAN,
    error_message TEXT,
    slot_info JSONB
) AS $$
DECLARE
    v_slot_record RECORD;
    v_working_session_record RECORD;
BEGIN
    -- Get slot information
    SELECT * INTO v_slot_record 
    FROM appointment_slots 
    WHERE id = p_slot_id;
    
    IF NOT FOUND THEN
        RETURN QUERY SELECT false, 'Slot not found'::TEXT, '{}'::JSONB;
        RETURN;
    END IF;
    
    -- Check if slot is active
    IF v_slot_record.is_active = false THEN
        RETURN QUERY SELECT false, 'Slot is disabled'::TEXT, to_jsonb(v_slot_record);
        RETURN;
    END IF;
    
    -- Check if slot is in the future (at least 1 hour from now to allow booking)
    IF v_slot_record.slot_time <= (NOW() + INTERVAL '1 hour') THEN
        RETURN QUERY SELECT false, 'Cannot book slot within the next hour'::TEXT, to_jsonb(v_slot_record);
        RETURN;
    END IF;
    
    -- Get working session info
    SELECT * INTO v_working_session_record 
    FROM working_sessions 
    WHERE id = v_slot_record.working_session_id;
    
    IF NOT FOUND THEN
        RETURN QUERY SELECT false, 'Working session not found'::TEXT, to_jsonb(v_slot_record);
        RETURN;
    END IF;
    
    -- Check if slot is full
    IF v_slot_record.booked_slots >= v_working_session_record.max_bookings THEN
        RETURN QUERY SELECT false, 'Slot is full'::TEXT, to_jsonb(v_slot_record);
        RETURN;
    END IF;
    
    -- Slot is valid
    RETURN QUERY SELECT true, 'Slot is available'::TEXT, to_jsonb(v_slot_record);
END;
$$ LANGUAGE plpgsql; 