package com.example.outfortyfive.Repository;

import java.time.LocalDate;
import java.util.Map;

/**
 * Defines the data access contract for interacting with the leave application database.
 */
public interface LeaveRepository {

    /**
     * Executes the Oracle Stored Procedure for a single leave request.
     * @param employeePerSNo The personnel number of the employee.
     * @param startDate The start date of the leave.
     * @param endDate The end date of the leave.
     * @param leaveType The type of leave.
     * @param requestorPerSNo The personnel number of the requestor (manager).
     * @param userIP The IP address of the user.
     * @param comments Optional comments.
     * @return A Map containing the output parameters from the stored procedure.
     */
    Map<String, Object> executeLeaveProcedure(
            String employeePerSNo,
            LocalDate startDate,
            LocalDate endDate,
            String leaveType,
            String requestorPerSNo,
            String userIP,
            String comments
    );
}