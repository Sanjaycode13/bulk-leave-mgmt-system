# Quick Start Guide - Get Your Application Running

## Current Status
✅ Oracle XE is installed and running (port 1521 is listening)  
✅ SQL Developer is downloaded  
❌ Application can't connect - **"ORA-01017: invalid username/password"**

## The Problem
The password in `application.properties` doesn't match what you set during Oracle installation.

## Quick Fix Steps

### Step 1: Launch SQL Developer
1. Extract: `sqldeveloper-24.3.1.347.1826-x64`
2. Navigate to: `sqldeveloper\bin\`
3. Run: `sqldeveloper.exe`

### Step 2: Test Connection with Different Credentials

Try these combinations in SQL Developer (File > New > Database Connection):

#### Option 1: SYSTEM user (Most Common)
```
Username: SYSTEM
Password: passwordvalue
Hostname: localhost
Port: 1521
Service name: XEPDB1
```

#### Option 2: SYSTEM with XE service
```
Username: SYSTEM
Password: passwordvalue
Hostname: localhost
Port: 1521
Service name: XE
```

#### Option 3: SYS user (if SYSTEM doesn't work)
```
Username: SYS
Password: passwordvalue
Role: SYSDBA
Hostname: localhost
Port: 1521
Service name: XEPDB1
```

### Step 3: Once Connected Successfully

1. **Note down the working credentials:**
   - Username: _______________
   - Password: _______________
   - Service name: _______________

2. **Update `outfortyfive/src/main/resources/application.properties`:**
   ```properties
   spring.datasource.username=<your_working_username>
   spring.datasource.password=<your_working_password>
   spring.datasource.url=jdbc:oracle:thin:@//localhost:1521/<your_service_name>
   ```

3. **Create the stored procedure:**
   - In SQL Developer, open: `outfortyfive/setup_oracle_procedure.sql`
   - Run the script (F5 or Run Script button)
   - You should see "Procedure created"

4. **Test the procedure:**
   - Run: `outfortyfive/test_oracle_connection.sql`
   - Or test manually:
   ```sql
   DECLARE
       v_result VARCHAR2(100);
       v_message VARCHAR2(500);
   BEGIN
       PROC_APPLY_LEAVE_EXCEPTION(
           'P1001', SYSDATE, SYSDATE + 5, 'Out45', 'M1234', '192.168.1.1', 'Test',
           v_result, v_message
       );
       DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
   END;
   /
   ```

5. **Start the application:**
   ```bash
   cd outfortyfive
   ./gradlew bootRun
   ```

## If Password Doesn't Work

If `passwordvalue` doesn't work, you might have:
- Changed it during installation
- Used a different password

**To reset the password:**
1. Connect as SYS with SYSDBA role
2. Run:
   ```sql
   ALTER USER SYSTEM IDENTIFIED BY passwordvalue;
   ```

## Files to Use

- **SQL Developer Setup:** `SQL_DEVELOPER_SETUP.md`
- **Stored Procedure Script:** `outfortyfive/setup_oracle_procedure.sql`
- **Connection Test:** `outfortyfive/test_oracle_connection.sql`
- **Application Config:** `outfortyfive/src/main/resources/application.properties`

## Expected Result

After fixing credentials and creating the procedure:
- ✅ Backend starts on `http://localhost:8080`
- ✅ Frontend is already running on `http://localhost:3000`
- ✅ You can submit leave requests through the web interface

