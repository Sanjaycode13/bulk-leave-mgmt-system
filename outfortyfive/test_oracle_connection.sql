-- Quick Oracle Connection Test Script
-- Run this in SQL Developer to test your connection

-- Test 1: Check current user
SELECT USER FROM DUAL;

-- Test 2: Check database name
SELECT name FROM v$database;

-- Test 3: Check service name
SELECT name FROM v$services;

-- Test 4: Check if procedure exists (after creating it)
SELECT object_name, object_type, status
FROM user_objects
WHERE object_name = 'PROC_APPLY_LEAVE_EXCEPTION';

-- Test 5: Show all tables (to verify connection works)
SELECT table_name FROM user_tables;

