#!/bin/bash
echo "========================================="
echo " Krushi Uttapana Bazar Samiti v3.0"
echo " Starting Spring Boot Backend..."
echo "========================================="
echo ""
echo "Make sure MySQL is running and the password"
echo "is set in backend/src/main/resources/application.properties"
echo ""
cd backend && mvn spring-boot:run
