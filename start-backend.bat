@echo off
echo =========================================
echo  Krushi Uttapana Bazar Samiti v3.0
echo  Starting Spring Boot Backend...
echo =========================================
echo.
echo STEP 1: Make sure MySQL is running
echo STEP 2: Check password in
echo         backend\src\main\resources\application.properties
echo.
cd backend
mvn spring-boot:run
pause
