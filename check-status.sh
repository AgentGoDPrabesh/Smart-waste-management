#!/bin/bash

echo "=========================================="
echo "Smart Waste Management - Status Check"
echo "=========================================="
echo ""

echo "1. Checking Backend (Port 8080)..."
if curl -s http://localhost:8080/api/auth/login > /dev/null 2>&1; then
    echo "   ✓ Backend is running"
else
    echo "   ✗ Backend is NOT running"
    echo "   → Run: cd backend && mvn spring-boot:run"
fi
echo ""

echo "2. Checking Frontend (Port 5173)..."
if curl -s http://localhost:5173 > /dev/null 2>&1; then
    echo "   ✓ Frontend is running"
else
    echo "   ✗ Frontend is NOT running"
    echo "   → Run: cd frontend && npm run dev"
fi
echo ""

echo "3. Checking MySQL..."
if systemctl is-active --quiet mysql 2>/dev/null || pgrep -x mysqld > /dev/null; then
    echo "   ✓ MySQL is running"
else
    echo "   ✗ MySQL might not be running"
    echo "   → Run: sudo systemctl start mysql"
fi
echo ""

echo "4. Checking Node processes..."
if pgrep -f "vite" > /dev/null; then
    echo "   ✓ Vite dev server is running"
else
    echo "   ✗ Vite dev server is NOT running"
fi
echo ""

echo "5. Checking Java processes..."
if pgrep -f "spring-boot:run" > /dev/null; then
    echo "   ✓ Spring Boot is running"
else
    echo "   ✗ Spring Boot is NOT running"
fi
echo ""

echo "=========================================="
echo "Next Steps:"
echo "1. Open browser console (F12) and check for errors"
echo "2. Make sure backend is running: make run-backend"
echo "3. Try accessing: http://localhost:5173/login"
echo "=========================================="

