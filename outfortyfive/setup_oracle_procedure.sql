-- Oracle Stored Procedure Setup Script
-- This script creates the stored procedure for processing leave requests

-- Connect as a user with CREATE PROCEDURE privileges
-- For Oracle XE, you may need to connect as SYS or create a dedicated user

-- Create or replace the stored procedure
CREATE OR REPLACE PROCEDURE PROC_APPLY_LEAVE_EXCEPTION (
    P_EMPLOYEE_PERS_NO IN VARCHAR2,
    P_START_DATE IN DATE,
    P_END_DATE IN DATE,
    P_LEAVE_TYPE IN VARCHAR2,
    P_REQUESTOR_PERS_NO IN VARCHAR2,
    P_USER_IP IN VARCHAR2,
    P_COMMENTS IN VARCHAR2,
    P_RESULT OUT VARCHAR2,
    P_MESSAGE OUT VARCHAR2
) AS
BEGIN
    -- This is a placeholder procedure
    -- Replace this logic with your actual business logic
    
    -- Example: Insert into a leave_requests table (create table if it doesn't exist)
    -- INSERT INTO leave_requests (employee_pers_no, start_date, end_date, leave_type, requestor_pers_no, user_ip, comments, created_date)
    -- VALUES (P_EMPLOYEE_PERS_NO, P_START_DATE, P_END_DATE, P_LEAVE_TYPE, P_REQUESTOR_PERS_NO, P_USER_IP, P_COMMENTS, SYSDATE);
    
    -- For now, just return success
    P_RESULT := 'SUCCESS';
    P_MESSAGE := 'Leave request processed successfully for employee: ' || P_EMPLOYEE_PERS_NO;
    
    COMMIT;
EXCEPTION
    WHEN OTHERS THEN
        P_RESULT := 'ERROR';
        P_MESSAGE := 'Error: ' || SQLERRM;
        ROLLBACK;
END;
/

-- Grant execute permission (adjust username as needed)
-- GRANT EXECUTE ON PROC_APPLY_LEAVE_EXCEPTION TO your_app_user;

-- Test the procedure
-- DECLARE
--     v_result VARCHAR2(100);
--     v_message VARCHAR2(500);
-- BEGIN
--     PROC_APPLY_LEAVE_EXCEPTION(
--         'P1001',
--         SYSDATE,
--         SYSDATE + 5,
--         'Out45',
--         'M1234',
--         '192.168.1.1',
--         'Test comment',
--         v_result,
--         v_message
--     );
--     DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
--     DBMS_OUTPUT.PUT_LINE('Message: ' || v_message);
-- END;
/

