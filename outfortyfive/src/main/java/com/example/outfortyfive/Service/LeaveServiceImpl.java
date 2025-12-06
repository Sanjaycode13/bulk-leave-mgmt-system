package com.example.outfortyfive.Service;

import com.example.outfortyfive.Model.BulkLeaveRequest;
import com.example.outfortyfive.Model.LeaveRequestItem;
import com.example.outfortyfive.Repository.LeaveRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Implementation of the LeaveService interface, containing the business logic
 * for processing and persisting leave requests.
 */
@Service
public class LeaveServiceImpl implements LeaveService {

    private final LeaveRepository leaveRepository;

    // Inject the Repository dependency
    @Autowired
    public LeaveServiceImpl(LeaveRepository leaveRepository) {
        this.leaveRepository = leaveRepository;
    }

    /**
     * Processes the bulk leave request by validating the input and calling
     * the repository layer to execute the Oracle Stored Procedure for each item.
     */
    @Override
    public List<Map<String, Object>> processBulkLeaveRequest(BulkLeaveRequest request) {
        
        List<Map<String, Object>> results = new ArrayList<>();
        
        // --- 1. Fetch Request Metadata ---
        String requestorPerSNo = request.getRequestorPerSNo(); // Manager/Approver
        String userIP = request.getUserIP(); // User IP Address

        // --- 2. Iterate and Process Individual Leave Items ---
        for (LeaveRequestItem item : request.getLeaveRequests()) {
            Map<String, Object> itemResult = new HashMap<>();
            
            // --- 3. Basic Validation ---
            if (item.getEmployeePerSNo() == null || item.getEmployeePerSNo().trim().isEmpty()) {
                // If validation fails, return an error message for this item
                itemResult.put("status", "ERROR");
                itemResult.put("message", "Missing Personnel Number for this leave item.");
                itemResult.put("leaveItem", item);
                results.add(itemResult);
                continue; // Skip to the next item
            }

            // --- 4. Call Repository (Stored Procedure Execution) ---
            try {
                // The repository method executes the stored procedure for one item
                Map<String, Object> procResult = leaveRepository.executeLeaveProcedure(
                    item.getEmployeePerSNo(),
                    item.getStartDate(),
                    item.getEndDate(),
                    item.getLeaveType(),
                    requestorPerSNo, // Manager
                    userIP,          // User IP
                    item.getComments()
                );
                
                // --- 5. Format Success Result ---
                itemResult.put("status", "SUCCESS");
                itemResult.put("message", "Procedure executed successfully.");
                // Add the output from the Oracle procedure
                itemResult.put("oracleOutput", procResult); 

            } catch (Exception e) {
                // --- 6. Format Database Error Result ---
                itemResult.put("status", "DB_ERROR");
                itemResult.put("message", "Error during Oracle procedure execution: " + e.getMessage());
            }

            itemResult.put("employeePerSNo", item.getEmployeePerSNo());
            results.add(itemResult);
        }

        return results;
    }
}