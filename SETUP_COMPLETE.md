# Complete Setup Guide - Oracle Database & Application

## ✅ What's Been Done

1. ✅ Fixed all code issues (method names, repository implementation, frontend-backend integration)
2. ✅ Oracle XE 21c installed and running on port 1521
3. ✅ Application properties configured
4. ✅ Repository code updated to handle OUT parameters

## 🔧 Next Steps Required

### Step 1: Create the Stored Procedure in Oracle

You need to run the SQL script to create the stored procedure. Here are your options:

#### Option A: Using SQL Developer (Recommended - GUI Tool)
1. Download Oracle SQL Developer from: https://www.oracle.com/database/sqldeveloper/
2. Install and open SQL Developer
3. Create a new connection:
   - Connection Name: `Oracle XE`
   - Username: `SYSTEM`
   - Password: `passwordvalue` (or the password you set during installation)
   - Hostname: `localhost`
   - Port: `1521`
   - Service Name: `XEPDB1` (try `XE` or `ORCL` if this doesn't work)
4. Connect and open the file: `outfortyfive/setup_oracle_procedure.sql`
5. Run the script (F5 or click Run Script)

#### Option B: Using SQL*Plus (Command Line)
1. Find SQL*Plus (usually in `C:\app\[username]\product\21c\dbhome_1\bin\sqlplus.exe`)
2. Run:
   ```cmd
   sqlplus SYSTEM/passwordvalue@localhost:1521/XEPDB1
   ```
3. Then run:
   ```sql
   @C:\Users\ADMIN\Desktop\aditya\outfortyfive\setup_oracle_procedure.sql
   ```

#### Option C: Using Oracle Database Express (Web Interface)
1. Open browser: `http://localhost:5500/em` (or check the port shown during installation)
2. Login with SYSTEM/passwordvalue
3. Navigate to SQL Workshop > SQL Commands
4. Copy and paste the contents of `setup_oracle_procedure.sql`
5. Click Run

### Step 2: Verify Connection Settings

If the default connection doesn't work, try these alternatives in `application.properties`:

**Service Name Options:**
- `XEPDB1` (most common for XE 21c)
- `XE` (for older XE versions)
- `ORCL` (if using standard Oracle)

**Username Options:**
- `SYSTEM` (recommended)
- `SYS` (if SYSTEM doesn't work, use `AS SYSDBA`)

**Example configurations:**

```properties
# Option 1: XEPDB1 (most likely)
spring.datasource.url=jdbc:oracle:thin:@//localhost:1521/XEPDB1
spring.datasource.username=SYSTEM
spring.datasource.password=passwordvalue

# Option 2: XE service
spring.datasource.url=jdbc:oracle:thin:@//localhost:1521/XE
spring.datasource.username=SYSTEM
spring.datasource.password=passwordvalue

# Option 3: Using SID (if service name doesn't work)
spring.datasource.url=jdbc:oracle:thin:@localhost:1521:XE
spring.datasource.username=SYSTEM
spring.datasource.password=passwordvalue
```

### Step 3: Start the Application

Once the stored procedure is created:

```bash
cd outfortyfive
./gradlew bootRun
```

The application should start on `http://localhost:8080`

### Step 4: Test the Application

1. Frontend is already running on: `http://localhost:3000`
2. Open the browser and go to: `http://localhost:3000`
3. Fill in the form:
   - Select employees
   - Choose dates
   - Select leave type
   - Enter requestor personnel number
   - Add remarks
4. Click "Apply Leave"
5. Check the response in the status message

## 🔍 Troubleshooting

### Connection Refused (ORA-12541)
- **Solution**: Oracle listener might not be running
- **Check**: `netstat -ano | findstr ":1521"` should show LISTENING
- **Fix**: Restart Oracle services or check listener status

### Invalid Username/Password
- **Solution**: Verify the password you set during installation
- **Check**: Look at `XEInstall.rsp` file - it shows the default password
- **Fix**: Update `application.properties` with correct password

### Procedure Not Found
- **Solution**: The stored procedure hasn't been created yet
- **Fix**: Run `setup_oracle_procedure.sql` as described in Step 1

### Wrong Service Name
- **Solution**: Try different service names (XEPDB1, XE, ORCL)
- **Check**: Look in Oracle installation directory for `tnsnames.ora`

## 📁 Important Files

- **SQL Script**: `outfortyfive/setup_oracle_procedure.sql`
- **Config**: `outfortyfive/src/main/resources/application.properties`
- **Setup Guide**: `outfortyfive/ORACLE_SETUP_INSTRUCTIONS.md`

## 🎯 Quick Test

After creating the procedure, test it directly in SQL:

```sql
DECLARE
    v_result VARCHAR2(100);
    v_message VARCHAR2(500);
BEGIN
    PROC_APPLY_LEAVE_EXCEPTION(
        'P1001',
        SYSDATE,
        SYSDATE + 5,
        'Out45',
        'M1234',
        '192.168.1.1',
        'Test comment',
        v_result,
        v_message
    );
    DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
    DBMS_OUTPUT.PUT_LINE('Message: ' || v_message);
END;
/
```

If this works, your application should work too!

