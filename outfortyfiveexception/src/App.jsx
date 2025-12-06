import React, { useState } from 'react';

// --- Dummy Data Setup ---
// Represents the list of available users (employees applying for leave)
const DUMMY_USERS = [
  { id: 'u001', name: 'Alice Johnson', persNo: 'P1001' },
  { id: 'u002', name: 'Bob Williams', persNo: 'P1002' },
  { id: 'u003', name: 'Charlie Brown', persNo: 'P1003' },
  { id: 'u004', name: 'Dana Scully', persNo: 'P1004' },
  { id: 'u005', name: 'Ethan Hunt', persNo: 'P1005' },
  { id: 'u006', name: 'Fiona Glenanne', persNo: 'P1006' },
  { id: 'u007', name: 'George Harrison', persNo: 'P1007' },
  { id: 'u008', name: 'Holly Golightly', persNo: 'P1008' },
  { id: 'u009', name: 'Ivy League', persNo: 'P1009' },
  { id: 'u010', name: 'Jake Peralta', persNo: 'P1010' },
];

// --- Utility: Dummy IP Address ---
const DUMMY_IP = '192.168.1.50'; // Placeholder IP address

const App = () => {
  const [selectedUserIds, setSelectedUserIds] = useState([]);
  const [formData, setFormData] = useState({
    fromDate: '',
    toDate: '',
    remarks: '',
    leaveType: 'Out45', // Default leave type
    // NEW FIELD for the person submitting the request
    requestorPersNo: '', 
  });
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // --- Handlers ---
  
  // Handles form field changes
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handles checkbox selection/deselection
  const handleUserToggle = (userId) => {
    setSelectedUserIds(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId) // Remove ID
        : [...prev, userId] // Add ID
    );
  };
  
  // Handles "Select All" functionality
  const handleSelectAll = (e) => {
      if (e.target.checked) {
          setSelectedUserIds(DUMMY_USERS.map(user => user.id));
      } else {
          setSelectedUserIds([]);
      }
  };

  // Simulates the API call to the Java/Oracle backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation checks
    if (selectedUserIds.length === 0) {
      setStatus('Please select at least one user to apply for leave.');
      return;
    }
    if (new Date(formData.fromDate) > new Date(formData.toDate)) {
        setStatus('The "From Date" cannot be after the "To Date". Please correct the dates.');
        return;
    }
    if (!formData.requestorPersNo) {
        setStatus('Requestor Personnel Number is required.');
        return;
    }
    if (!formData.leaveType) {
        setStatus('Leave Type is required.');
        return;
    }

    setIsLoading(true);
    setStatus('Submitting leave requests to Java backend...');

    // 1. Structure the array of individual leave requests matching backend DTO structure
    const leaveRequests = selectedUserIds.map(id => {
      const user = DUMMY_USERS.find(u => u.id === id);
      return {
        // Match backend LeaveRequestItem structure
        employeePerSNo: user.persNo, // Changed from user_persno
        startDate: formData.fromDate, // Changed from fromDate
        endDate: formData.toDate, // Changed from toDate
        leaveType: formData.leaveType,
        comments: formData.remarks, // Changed from remarks
      };
    });
    
    // 2. Create the final bulk payload structure matching backend BulkLeaveRequest
    const payload = {
        requestorPerSNo: formData.requestorPersNo, // Match backend field name
        userIP: DUMMY_IP, // System IP
        leaveRequests: leaveRequests
    };

    console.log('API Payload (Sending to /api/leave/bulk-apply):', payload);
    
    try {
      // Real API call to Spring Boot backend
      const response = await fetch('http://localhost:8080/api/leave/bulk-apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error occurred' }));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const results = await response.json();
      console.log('API Response:', results);

      // Check if all requests were successful
      const successCount = results.filter(r => r.status === 'SUCCESS').length;
      const errorCount = results.filter(r => r.status === 'ERROR' || r.status === 'DB_ERROR').length;

      if (errorCount === 0) {
        setStatus(`Successfully submitted leave for ${successCount} user(s)! Requestor: ${formData.requestorPersNo}`);
      } else {
        setStatus(`Partially successful: ${successCount} succeeded, ${errorCount} failed. Check console for details.`);
      }

      // Reset form after successful submission
      setSelectedUserIds([]);
      setFormData({ fromDate: '', toDate: '', remarks: '', leaveType: 'Out45', requestorPersNo: '' });
      
    } catch (error) {
      console.error('Error submitting leave requests:', error);
      setStatus(`Error: ${error.message}. Make sure the backend is running on http://localhost:8080`);
    } finally {
      setIsLoading(false);
    }
  };
  
  // --- UI Components ---

  const isFormInvalid = selectedUserIds.length === 0 || isLoading || !formData.fromDate || !formData.toDate || !formData.remarks || !formData.leaveType || !formData.requestorPersNo;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Professional Header with Gradient - Compact */}
        <header className="mb-6 lg:mb-8 text-center">
          <div className="inline-block mb-3">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-xl shadow-xl">
              <svg className="w-12 h-12 mx-auto text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent mb-2 tracking-tight">
            Bulk Leave Management System
          </h1>
          <p className="text-base lg:text-lg text-gray-600 font-medium">
            Streamlined leave application processing for multiple employees
          </p>
        </header>

        {/* Two-Column Layout - Full Width Utilization */}
        <main className="bg-white rounded-3xl shadow-2xl border border-gray-100 backdrop-blur-sm bg-opacity-95 overflow-hidden">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-0" style={{ maxHeight: 'calc(100vh - 200px)', height: 'calc(100vh - 200px)' }}>

            {/* Left Column - Employee Selection */}
            <div className="lg:border-r-2 lg:border-gray-200 p-6 lg:p-8 flex flex-col h-full bg-gradient-to-br from-gray-50 to-white overflow-hidden">
              <div className="flex items-center justify-between mb-4 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold shadow-lg">
                    1
                  </div>
                  <label className="text-xl lg:text-2xl font-bold text-gray-800">
                    Select Employees
                  </label>
                </div>
                <span className="text-base font-semibold text-blue-600 bg-blue-100 px-4 py-2 rounded-full shadow-sm">
                  {selectedUserIds.length} selected
                </span>
              </div>
              <div 
                className="flex-1 overflow-y-auto p-4 border-2 border-gray-200 rounded-xl bg-white space-y-2 shadow-inner min-h-0"
                style={{ scrollbarWidth: 'thin' }}
              >
                <div className="sticky top-0 bg-gradient-to-r from-blue-50 to-indigo-50 pb-2 z-10 border-b-2 border-blue-200 -mt-1 rounded-t-lg mb-3">
                     <label className="flex items-center text-sm font-bold text-indigo-700 cursor-pointer p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all duration-200 group">
                        <input
                            type="checkbox"
                            checked={selectedUserIds.length === DUMMY_USERS.length && DUMMY_USERS.length > 0}
                            onChange={handleSelectAll}
                            className="h-4 w-4 text-indigo-600 border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 mr-2 cursor-pointer group-hover:border-indigo-500 transition-colors"
                        />
                        <span className="flex items-center gap-2 text-sm">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Select All ({DUMMY_USERS.length})
                        </span>
                    </label>
                </div>
                {DUMMY_USERS.map((user, index) => (
                  <label 
                    key={user.id} 
                    className={`flex items-center text-gray-700 cursor-pointer p-3 rounded-lg transition-all duration-200 ${
                      selectedUserIds.includes(user.id)
                        ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 shadow-sm'
                        : 'hover:bg-gray-50 border-2 border-transparent hover:border-gray-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedUserIds.includes(user.id)}
                      onChange={() => handleUserToggle(user.id)}
                      className="h-4 w-4 text-indigo-600 border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 cursor-pointer transition-all flex-shrink-0"
                    />
                    <div className="ml-3 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-xs shadow-sm flex-shrink-0 ${
                          selectedUserIds.includes(user.id)
                            ? 'bg-gradient-to-br from-blue-500 to-indigo-600'
                            : 'bg-gradient-to-br from-gray-400 to-gray-500'
                        }`}>
                          {user.name.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-gray-800 text-sm truncate">{user.name}</div>
                          <div className="text-xs text-gray-500 font-mono">{user.persNo}</div>
                        </div>
                      </div>
                    </div>
                    {selectedUserIds.includes(user.id) && (
                      <svg className="w-5 h-5 text-green-500 ml-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </label>
                ))}
              </div>
            </div>

            {/* Right Column - Leave Details Form */}
            <div className="p-6 lg:p-8 flex flex-col h-full bg-white overflow-hidden">
              <div className="flex items-center gap-3 mb-6 flex-shrink-0">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold shadow-lg">
                  2
                </div>
                <label className="text-xl lg:text-2xl font-bold text-gray-800">
                  Leave Details
                </label>
              </div>
              <div className="flex-1 space-y-5 overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin' }}>
                
                {/* Dates Row with Icons - Side by Side */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="group">
                    <label htmlFor="fromDate" className="flex items-center gap-2 text-xs font-semibold text-gray-700 mb-2">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Start Date
                    </label>
                    <input
                      id="fromDate"
                      name="fromDate"
                      type="date"
                      required
                      value={formData.fromDate}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2.5 border-2 border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white font-medium text-gray-700 hover:border-gray-400 text-sm"
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="toDate" className="flex items-center gap-2 text-xs font-semibold text-gray-700 mb-2">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      End Date
                    </label>
                    <input
                      id="toDate"
                      name="toDate"
                      type="date"
                      required
                      value={formData.toDate}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2.5 border-2 border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white font-medium text-gray-700 hover:border-gray-400 text-sm"
                    />
                  </div>
                </div>

                {/* Leave Type with Enhanced Styling */}
                <div>
                  <label htmlFor="leaveType" className="flex items-center gap-2 text-xs font-semibold text-gray-700 mb-2">
                    <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Leave Type
                    <span className="text-red-500 font-bold">*</span>
                  </label>
                  <select
                    id="leaveType"
                    name="leaveType"
                    required
                    value={formData.leaveType}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border-2 border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 bg-white font-medium text-gray-700 hover:border-gray-400 cursor-pointer text-sm"
                  >
                    <option value="Out45">Out45</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Sick">Sick</option>
                    <option value="Personal">Personal</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Enhanced Remarks/Description */}
                <div>
                  <label htmlFor="remarks" className="flex items-center gap-2 text-xs font-semibold text-gray-700 mb-2">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Remarks / Reason for Leave
                  </label>
                  <textarea
                    id="remarks"
                    name="remarks"
                    rows="4"
                    required
                    value={formData.remarks}
                    onChange={handleFormChange}
                    placeholder="Provide a detailed reason for the leave request..."
                    className="w-full px-3 py-2.5 border-2 border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white font-medium text-gray-700 hover:border-gray-400 resize-y text-sm"
                  ></textarea>
                </div>
                
                {/* Enhanced Requestor Info Section */}
                <div className="pt-3 border-t-2 border-gray-200">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="requestorPersNo" className="flex items-center gap-2 text-xs font-semibold text-gray-700 mb-2">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Requestor ID
                        <span className="text-red-500 font-bold">*</span>
                      </label>
                      <input
                        id="requestorPersNo"
                        name="requestorPersNo"
                        type="text"
                        required
                        value={formData.requestorPersNo}
                        onChange={handleFormChange}
                        placeholder="M1234"
                        className="w-full px-3 py-2.5 border-2 border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 bg-white font-medium text-gray-700 hover:border-gray-400 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="userIP" className="flex items-center gap-2 text-xs font-semibold text-gray-700 mb-2">
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                        System IP
                      </label>
                      <input
                        id="userIP_dummy"
                        name="userIP_dummy"
                        type="text"
                        disabled
                        value={DUMMY_IP}
                        className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100 text-gray-500 cursor-not-allowed font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>

              </div>
              
              {/* Submit Button - Fixed at bottom of right column */}
              <div className="mt-4 pt-4 border-t-2 border-gray-200 flex-shrink-0 bg-white">
                <button
                  type="submit"
                  disabled={isFormInvalid}
                  className={`w-full flex items-center justify-center gap-3 py-3.5 px-6 border border-transparent rounded-xl shadow-xl text-base font-bold text-white transition-all duration-300 transform
                    ${!isFormInvalid
                      ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-offset-2 hover:scale-[1.02] hover:shadow-2xl active:scale-[0.98]' 
                      : 'bg-gradient-to-r from-gray-400 to-gray-500 cursor-not-allowed opacity-60'
                    }`}
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Submit for {selectedUserIds.length} Employee{selectedUserIds.length !== 1 ? 's' : ''}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </form>
        </main>
        
        {/* Enhanced Status Message with Icons - Full Width */}
        {status && (
            <div className={`mt-4 p-5 rounded-2xl border-2 shadow-xl backdrop-blur-sm transition-all duration-300 ${
                status.includes('Successfully') 
                  ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-300 text-green-800' 
                  : status.includes('Error') || status.includes('failed')
                  ? 'bg-gradient-to-r from-red-50 to-rose-50 border-red-300 text-red-800'
                  : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300 text-blue-800'
            }`}>
                <div className="flex items-start gap-3">
                  {status.includes('Successfully') ? (
                    <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  )}
                  <p className="font-semibold text-sm leading-relaxed">{status}</p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default App;
