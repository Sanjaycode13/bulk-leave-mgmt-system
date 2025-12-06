-- Quick verification script to test the procedure
-- Run this in SQL Developer to verify everything works

-- 1. Check if procedure exists
SELECT object_name, object_type, status
FROM user_objects
WHERE object_name = 'PROC_APPLY_LEAVE_EXCEPTION';

-- 2. Test the procedure
SET SERVEROUTPUT ON;
DECLARE
    v_result VARCHAR2(100);
    v_message VARCHAR2(500);
BEGIN
    PROC_APPLY_LEAVE_EXCEPTION(
        'P1001',
        SYSDATE,
        SYSDATE + 5,
        'Out45',
        'M1234',
        '192.168.1.1',
        'Test comment from SQL Developer',
        v_result,
        v_message
    );
    DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
    DBMS_OUTPUT.PUT_LINE('Message: ' || v_message);
END;
/

