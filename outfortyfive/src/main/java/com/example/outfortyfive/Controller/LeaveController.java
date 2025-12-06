package com.example.outfortyfive.Controller;

import com.example.outfortyfive.Model.BulkLeaveRequest;
import com.example.outfortyfive.Service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller to handle HTTP requests for bulk leave submission.
 */
@RestController
@RequestMapping("/api/leave")
public class LeaveController {

    private final LeaveService leaveService;

    @Autowired
    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }

    /**
     * Endpoint to process a bulk submission of leave requests.
     * Maps to POST /api/leave/bulk-apply
     * * @param request The JSON payload mapped to the BulkLeaveRequest DTO.
     * @return A ResponseEntity containing a list of results (one per employee).
     */
    @PostMapping("/bulk-apply")
    public ResponseEntity<List<Map<String, Object>>> submitBulkLeave(
            @RequestBody BulkLeaveRequest request) {

        if (request == null || request.getLeaveRequests() == null || request.getLeaveRequests().isEmpty()) {
            // Handle case where the request body is missing or empty
            return ResponseEntity.badRequest().body(List.of(Map.of("error", "Request payload is empty or invalid.")));
        }

        // Delegate the processing to the service layer
        List<Map<String, Object>> results = leaveService.processBulkLeaveRequest(request);
        
        // Return 200 OK with the detailed results
        return ResponseEntity.ok(results);
    }
}