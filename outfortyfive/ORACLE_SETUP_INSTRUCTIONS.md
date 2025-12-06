# Oracle Database Setup Instructions

## Step 1: Connect to Oracle Database

Open SQL*Plus or SQL Developer and connect as SYSTEM user:

```sql
-- Connect using SQL*Plus (run from command prompt)
sqlplus SYSTEM/passwordvalue@localhost:1521/XEPDB1

-- Or if using SQL Developer:
-- Host: localhost
-- Port: 1521
-- Service Name: XEPDB1
-- Username: SYSTEM
-- Password: passwordvalue (or the password you set during installation)
```

## Step 2: Create the Stored Procedure

Run the SQL script to create the stored procedure:

```sql
-- Option 1: From SQL*Plus command line
@setup_oracle_procedure.sql

-- Option 2: Copy and paste the contents of setup_oracle_procedure.sql into SQL*Plus or SQL Developer
```

## Step 3: Verify the Procedure

Test that the procedure was created:

```sql
-- Check if procedure exists
SELECT object_name, object_type 
FROM user_procedures 
WHERE object_name = 'PROC_APPLY_LEAVE_EXCEPTION';

-- Test the procedure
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

## Step 4: Update Application Properties

If you used a different password during Oracle installation, update `application.properties`:

```properties
spring.datasource.username=SYSTEM
spring.datasource.password=your_actual_password
spring.datasource.url=jdbc:oracle:thin:@//localhost:1521/XEPDB1
```

## Step 5: Start the Application

After setting up the procedure, start the Spring Boot application:

```bash
cd outfortyfive
./gradlew bootRun
```

## Troubleshooting

### Connection Issues

If you get connection errors:
1. Verify Oracle listener is running: `netstat -ano | findstr ":1521"`
2. Check Oracle services: `Get-Service | Where-Object {$_.Name -like "*Oracle*"}`
3. Verify service name: Try `XEPDB1`, `XE`, or `ORCL` depending on your installation

### Permission Issues

If you get permission errors when creating the procedure:
1. Connect as SYS user: `sqlplus sys/passwordvalue@localhost:1521/XEPDB1 AS SYSDBA`
2. Grant privileges: `GRANT CREATE PROCEDURE TO SYSTEM;`

### Alternative Service Names

Oracle XE might use different service names:
- `XEPDB1` (most common for XE 21c)
- `XE` (for older XE versions)
- `ORCL` (if using standard Oracle)

Check your `tnsnames.ora` file or try different service names in the connection URL.

