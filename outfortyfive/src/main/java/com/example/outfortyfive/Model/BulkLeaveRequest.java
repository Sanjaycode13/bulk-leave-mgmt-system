package com.example.outfortyfive.Model;

import lombok.Data;
import java.util.List;

/**
 * The top-level Data Transfer Object (DTO) for the bulk leave submission.
 * This directly maps the entire JSON payload sent from the React frontend.
 * The @Data annotation from Lombok automatically generates getters, 
 * setters, toString, equals, and hashCode methods.
 */
@Data
public class BulkLeaveRequest {
    
    // The Personnel Number of the person submitting the form (the manager/approver)
    private String requestorPerSNo;
    
    // The IP address of the system where the request originated
    private String userIP;
    
    // The list of all individual leave requests being submitted in this batch
    // This requires the LeaveRequestItem class to exist in this package.
    private List<LeaveRequestItem> leaveRequests;
    
}