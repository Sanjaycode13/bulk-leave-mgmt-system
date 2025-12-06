package com.example.outfortyfive.Model;

import lombok.Data;
import java.time.LocalDate;

/**
 * Data Transfer Object (DTO) representing a single leave exception request
 * within the bulk submission.
 * * NOTE: Using LocalDate for proper date handling.
 */
@Data
public class LeaveRequestItem {
    
    // Personnel Number of the employee taking the leave (the requestee)
    private String employeePerSNo;

    // The start date of the leave exception
    private LocalDate startDate;
    
    // The end date of the leave exception
    private LocalDate endDate;
    
    // The specific type of leave exception (e.g., "Out45", "Emergency")
    private String leaveType;
    
    // Any required comments or justification for the leave
    private String comments;
}