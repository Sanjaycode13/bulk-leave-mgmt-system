package com.example.outfortyfive.Repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SqlOutParameter;
import org.springframework.jdbc.core.SqlParameter;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

/**
 * Implementation of LeaveRepository that executes Oracle stored procedures
 * for processing leave requests.
 */
@Repository
public class LeaveRepositoryImpl implements LeaveRepository {

    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public LeaveRepositoryImpl(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    /**
     * Executes the Oracle Stored Procedure for a single leave request.
     * 
     * Note: This assumes a stored procedure named "PROC_APPLY_LEAVE_EXCEPTION" 
     * or similar. You may need to adjust the procedure name and parameter names
     * to match your actual Oracle database schema.
     */
    @Override
    public Map<String, Object> executeLeaveProcedure(
            String employeePerSNo,
            LocalDate startDate,
            LocalDate endDate,
            String leaveType,
            String requestorPerSNo,
            String userIP,
            String comments) {

        try {
            // Create a SimpleJdbcCall for the stored procedure
            // Adjust the procedure name to match your Oracle database
            SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                    .withProcedureName("PROC_APPLY_LEAVE_EXCEPTION")
                    .declareParameters(
                            new org.springframework.jdbc.core.SqlParameter("P_EMPLOYEE_PERS_NO", java.sql.Types.VARCHAR),
                            new org.springframework.jdbc.core.SqlParameter("P_START_DATE", java.sql.Types.DATE),
                            new org.springframework.jdbc.core.SqlParameter("P_END_DATE", java.sql.Types.DATE),
                            new org.springframework.jdbc.core.SqlParameter("P_LEAVE_TYPE", java.sql.Types.VARCHAR),
                            new org.springframework.jdbc.core.SqlParameter("P_REQUESTOR_PERS_NO", java.sql.Types.VARCHAR),
                            new org.springframework.jdbc.core.SqlParameter("P_USER_IP", java.sql.Types.VARCHAR),
                            new org.springframework.jdbc.core.SqlParameter("P_COMMENTS", java.sql.Types.VARCHAR),
                            new org.springframework.jdbc.core.SqlOutParameter("P_RESULT", java.sql.Types.VARCHAR),
                            new org.springframework.jdbc.core.SqlOutParameter("P_MESSAGE", java.sql.Types.VARCHAR)
                    );

            // Prepare input parameters
            Map<String, Object> inParams = new HashMap<>();
            inParams.put("P_EMPLOYEE_PERS_NO", employeePerSNo);
            inParams.put("P_START_DATE", java.sql.Date.valueOf(startDate));
            inParams.put("P_END_DATE", java.sql.Date.valueOf(endDate));
            inParams.put("P_LEAVE_TYPE", leaveType);
            inParams.put("P_REQUESTOR_PERS_NO", requestorPerSNo);
            inParams.put("P_USER_IP", userIP);
            inParams.put("P_COMMENTS", comments);

            // Execute the stored procedure
            Map<String, Object> result = jdbcCall.execute(inParams);

            // Return the result map (contains OUT parameters from the procedure)
            return result != null ? result : new HashMap<>();

        } catch (Exception e) {
            // Log the error and rethrow
            throw new RuntimeException("Error executing leave procedure for employee: " + employeePerSNo, e);
        }
    }
}

