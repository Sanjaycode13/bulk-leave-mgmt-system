package com.example.outfortyfive.Service;

import com.example.outfortyfive.Model.BulkLeaveRequest;
import java.util.List;
import java.util.Map;

/**
 * Defines the contract for processing leave requests, including bulk submissions.
 */
public interface LeaveService {

    /**
     * Processes a bulk request for leave exceptions.
     * @param request The BulkLeaveRequest DTO containing all submitted data.
     * @return A List of Maps, where each map contains the result (success/error)
     * for an individual leave request item.
     */
    List<Map<String, Object>> processBulkLeaveRequest(BulkLeaveRequest request);

}