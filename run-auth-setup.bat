@echo off
echo 🔐 Setting up Authentication Database...
echo.

REM Set PostgreSQL bin directory in PATH
set PATH=%PATH%;C:\Program Files\PostgreSQL\17\bin

REM Check if SQL file exists
if not exist "setup-auth-database.sql" (
    echo ❌ SQL file not found: setup-auth-database.sql
    echo Please ensure you're running this script from the project root directory
    pause
    exit /b 1
)

echo 📁 SQL file found: setup-auth-database.sql
echo.
echo 🚀 Executing SQL file...
echo You will be prompted for your PostgreSQL password (postgres123)
echo.

REM Execute the SQL file
psql -U postgres -d contract_network_db -f setup-auth-database.sql

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Authentication database setup completed successfully!
    echo 🎉 You can now test the authentication endpoints
) else (
    echo.
    echo ❌ Database setup failed with error code: %ERRORLEVEL%
)

echo.
echo 📋 Next steps:
echo 1. Test the authentication endpoints with Postman
echo 2. Try registering a new user
echo 3. Test login and token generation
echo 4. Test protected routes
echo.
pause
