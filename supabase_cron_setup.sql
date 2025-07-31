-- ============================================================================
-- SUPABASE CRON JOB SETUP
-- ============================================================================

-- Enable pg_cron extension (if not already enabled)
-- Note: This requires admin privileges in Supabase
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- ============================================================================
-- CRON JOB SCHEDULES
-- ============================================================================

-- Daily maintenance job (runs every day at 00:00)
-- This will disable past slots, disable full slots, and cleanup old slots
SELECT cron.schedule(
    'daily-slot-maintenance',
    '0 0 * * *', -- Every day at midnight
    'SELECT run_daily_maintenance();'
);

-- Quarterly maintenance job (runs every 3 months on 1st at 00:00)
-- This will create slots for next 3 months
SELECT cron.schedule(
    'quarterly-slot-maintenance',
    '0 0 1 */3 *', -- 1st of every 3 months at midnight (Jan, Apr, Jul, Oct)
    'SELECT run_quarterly_maintenance();'
);

-- Alternative quarterly schedule (if you prefer specific months)
-- SELECT cron.schedule(
--     'quarterly-slot-maintenance-alt',
--     '0 0 1 1,4,7,10 *', -- 1st of Jan, Apr, Jul, Oct at midnight
--     'SELECT run_quarterly_maintenance();'
-- );

-- ============================================================================
-- MANUAL TRIGGER FUNCTIONS (for testing)
-- ============================================================================

-- Function to manually trigger daily maintenance
CREATE OR REPLACE FUNCTION trigger_daily_maintenance()
RETURNS JSONB AS $$
BEGIN
    RETURN run_daily_maintenance();
END;
$$ LANGUAGE plpgsql;

-- Function to manually trigger quarterly maintenance
CREATE OR REPLACE FUNCTION trigger_quarterly_maintenance()
RETURNS JSONB AS $$
BEGIN
    RETURN run_quarterly_maintenance();
END;
$$ LANGUAGE plpgsql;

-- Function to manually trigger slot cleanup
CREATE OR REPLACE FUNCTION trigger_slot_cleanup()
RETURNS JSONB AS $$
DECLARE
    result JSONB;
    deleted_count INTEGER;
BEGIN
    SELECT cleanup_old_appointment_slots() INTO deleted_count;
    
    result := jsonb_build_object(
        'deleted_slots', deleted_count,
        'timestamp', NOW()
    );
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- CRON JOB MANAGEMENT FUNCTIONS
-- ============================================================================

-- Function to list all active cron jobs
CREATE OR REPLACE FUNCTION list_cron_jobs()
RETURNS TABLE (
    job_id BIGINT,
    schedule TEXT,
    command TEXT,
    active BOOLEAN
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        c.jobid,
        c.schedule,
        c.command,
        c.active
    FROM cron.job c
    WHERE c.command LIKE '%slot%' OR c.command LIKE '%maintenance%'
    ORDER BY c.jobid;
END;
$$ LANGUAGE plpgsql;

-- Function to disable a cron job
CREATE OR REPLACE FUNCTION disable_cron_job(job_name TEXT)
RETURNS BOOLEAN AS $$
BEGIN
    PERFORM cron.alter_job(
        (SELECT jobid FROM cron.job WHERE jobname = job_name),
        enabled := false
    );
    RETURN TRUE;
EXCEPTION
    WHEN OTHERS THEN
        RETURN FALSE;
END;
$$ LANGUAGE plpgsql;

-- Function to enable a cron job
CREATE OR REPLACE FUNCTION enable_cron_job(job_name TEXT)
RETURNS BOOLEAN AS $$
BEGIN
    PERFORM cron.alter_job(
        (SELECT jobid FROM cron.job WHERE jobname = job_name),
        enabled := true
    );
    RETURN TRUE;
EXCEPTION
    WHEN OTHERS THEN
        RETURN FALSE;
END;
$$ LANGUAGE plpgsql;

-- Function to delete a cron job
CREATE OR REPLACE FUNCTION delete_cron_job(job_name TEXT)
RETURNS BOOLEAN AS $$
BEGIN
    PERFORM cron.unschedule(
        (SELECT jobid FROM cron.job WHERE jobname = job_name)
    );
    RETURN TRUE;
EXCEPTION
    WHEN OTHERS THEN
        RETURN FALSE;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- SETUP INSTRUCTIONS
-- ============================================================================

/*
SETUP INSTRUCTIONS:

1. Run this SQL file in your Supabase SQL Editor

2. Verify cron jobs are created:
   SELECT list_cron_jobs();

3. Test manual triggers:
   SELECT trigger_daily_maintenance();
   SELECT trigger_quarterly_maintenance();
   SELECT trigger_slot_cleanup();

4. Monitor cron job logs:
   SELECT * FROM cron.job_run_details 
   WHERE jobid IN (SELECT jobid FROM cron.job WHERE jobname LIKE '%slot%')
   ORDER BY start_time DESC;

5. To disable/enable jobs:
   SELECT disable_cron_job('daily-slot-maintenance');
   SELECT enable_cron_job('daily-slot-maintenance');

6. To delete jobs:
   SELECT delete_cron_job('daily-slot-maintenance');

CRON SCHEDULE FORMAT:
┌───────────── minute (0 - 59)
│ ┌───────────── hour (0 - 23)
│ │ ┌───────────── day of month (1 - 31)
│ │ │ ┌───────────── month (1 - 12)
│ │ │ │ ┌───────────── day of week (0 - 6) (Sunday=0)
│ │ │ │ │
* * * * *

EXAMPLES:
- '0 0 * * *'     = Daily at midnight
- '0 0 1 * *'     = Monthly on 1st at midnight  
- '0 2 * * 1'     = Weekly on Monday at 2 AM
- '0 */6 * * *'   = Every 6 hours
- '*/15 * * * *'  = Every 15 minutes
*/ 