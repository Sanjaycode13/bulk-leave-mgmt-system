# Oracle SQL Developer Setup Guide

## Step 1: Extract and Launch SQL Developer

1. Extract the SQL Developer zip file: `sqldeveloper-24.3.1.347.1826-x64`
2. Navigate to the extracted folder
3. Go to `sqldeveloper\bin\` folder
4. Run `sqldeveloper.exe`

## Step 2: Create a New Database Connection

1. In SQL Developer, click the **"+"** icon or go to **File > New > Database Connection**

2. Fill in the connection details:

   **Connection Name:** `Oracle XE Local`
   
   **Username:** Try these in order:
   - `SYSTEM` (most common)
   - `SYS` (if SYSTEM doesn't work)
   
   **Password:** 
   - Default from installation: `passwordvalue`
   - If that doesn't work, check what password you entered during Oracle installation
   
   **Connection Type:** `Basic`
   
   **Role:** `default` (or `SYSDBA` if using SYS user)
   
   **Hostname:** `localhost`
   
   **Port:** `1521`
   
   **Service name:** Try these in order:
   - `XEPDB1` (most common for Oracle XE 21c)
   - `XE` (for older XE versions)
   - `ORCL` (if using standard Oracle)

3. Click **Test** to verify the connection
4. If successful, click **Save** and then **Connect**

## Step 3: Find the Correct Connection Details

If the connection fails, try these combinations:

### Username Options:
- `SYSTEM`
- `SYS` (with Role: `SYSDBA`)
- `HR` (if HR schema was unlocked)

### Service Name Options:
- `XEPDB1`
- `XE`
- `ORCL`

### Password:
- Check what you entered during Oracle installation
- Default from `XEInstall.rsp` was: `passwordvalue`

## Step 4: Once Connected - Create the Stored Procedure

1. After successfully connecting, open a new SQL worksheet (File > New > SQL Worksheet)

2. Open the file: `outfortyfive/setup_oracle_procedure.sql`

3. Copy the entire contents and paste into the SQL worksheet

4. Click **Run Script** (F5) or click the green "Run Script" button

5. You should see "Procedure created" message

## Step 5: Update Application Properties

Once you know the correct credentials from Step 2, update:

`outfortyfive/src/main/resources/application.properties`

```properties
spring.datasource.username=SYSTEM  # or SYS, or whatever worked
spring.datasource.password=passwordvalue  # or your actual password
spring.datasource.url=jdbc:oracle:thin:@//localhost:1521/XEPDB1  # or XE, or ORCL
```

## Step 6: Test the Procedure

In SQL Developer, run this test:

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

Enable DBMS_OUTPUT: View > Dbms Output, then click the green "+" to enable it for your connection.

## Troubleshooting

### "Invalid username/password"
- Verify the password you set during Oracle installation
- Try connecting as SYS with SYSDBA role
- Password might be case-sensitive

### "Service name not found"
- Try different service names: XEPDB1, XE, ORCL
- Check Oracle installation logs for the actual service name

### "Listener not found"
- Make sure Oracle services are running
- Check: `netstat -ano | findstr ":1521"` should show LISTENING

