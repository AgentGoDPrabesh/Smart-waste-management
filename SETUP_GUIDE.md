# Smart Waste Management System - Complete Setup Guide

This guide will help you set up and run the Smart Waste Management System from scratch.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

### Required Software

1. **Java Development Kit (JDK) 11 or higher**
   ```bash
   java -version
   ```
   - If not installed, download from: https://adoptium.net/
   - Or install via package manager:
     ```bash
     # Ubuntu/Debian
     sudo apt update
     sudo apt install openjdk-11-jdk
     
     # macOS (with Homebrew)
     brew install openjdk@11
     ```

2. **Maven 3.6+**
   ```bash
   mvn -version
   ```
   - If not installed:
     ```bash
     # Ubuntu/Debian
     sudo apt install maven
     
     # macOS (with Homebrew)
     brew install maven
     ```

3. **Node.js 18+ and npm**
   ```bash
   node -version
   npm -version
   ```
   - If not installed, download from: https://nodejs.org/
   - Or install via package manager:
     ```bash
     # Ubuntu/Debian
     curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
     sudo apt install -y nodejs
     
     # macOS (with Homebrew)
     brew install node
     ```

4. **MySQL 8.0+**
   ```bash
   mysql --version
   ```
   - If not installed:
     ```bash
     # Ubuntu/Debian
     sudo apt update
     sudo apt install mysql-server
     sudo systemctl start mysql
     sudo systemctl enable mysql
     
     # macOS (with Homebrew)
     brew install mysql
     brew services start mysql
     ```

5. **Make** (for using Makefile commands)
   ```bash
   make --version
   ```
   - Usually pre-installed on Linux/macOS
   - If not:
     ```bash
     # Ubuntu/Debian
     sudo apt install make
     ```

## Step-by-Step Setup Instructions

### Step 1: Clone/Navigate to Project Directory

```bash
cd /home/atos-mv/Desktop/PRABESH
```

### Step 2: Verify Prerequisites

Run this command to check all prerequisites:

```bash
echo "Java:" && java -version && \
echo "Maven:" && mvn -version && \
echo "Node:" && node -version && \
echo "npm:" && npm -version && \
echo "MySQL:" && mysql --version && \
echo "Make:" && make --version
```

### Step 3: Configure Database

1. **Start MySQL service** (if not running):
   ```bash
   # Linux
   sudo systemctl start mysql
   
   # macOS
   brew services start mysql
   ```

2. **Create MySQL user and database** (optional - will be auto-created):
   ```bash
   mysql -u root -p
   ```
   
   Then in MySQL prompt:
   ```sql
   CREATE DATABASE IF NOT EXISTS waste_management_db;
   CREATE USER IF NOT EXISTS 'waste_user'@'localhost' IDENTIFIED BY 'waste_password';
   GRANT ALL PRIVILEGES ON waste_management_db.* TO 'waste_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

3. **Update database configuration** in `backend/src/main/resources/application.yml`:
   ```yaml
   spring:
     datasource:
       url: jdbc:mysql://localhost:3306/waste_management_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
       username: root          # Change to your MySQL username
       password: root          # Change to your MySQL password
   ```

### Step 4: Install Dependencies

#### Option A: Using Makefile (Recommended)

```bash
# Install all dependencies
make setup

# Or install separately
make install-backend
make install-frontend
```

#### Option B: Manual Installation

**Backend:**
```bash
cd backend
mvn clean install -DskipTests
cd ..
```

**Frontend:**
```bash
cd frontend
npm install
cd ..
```

### Step 5: Build the Application

#### Using Makefile:
```bash
make build-all
```

#### Manual:
```bash
# Build backend
cd backend
mvn clean package -DskipTests
cd ..

# Build frontend (optional for development)
cd frontend
npm run build
cd ..
```

### Step 6: Run the Application

#### Option A: Using Makefile (Recommended)

**Run both backend and frontend:**
```bash
make run-all
```

**Or run separately:**
```bash
# Terminal 1 - Backend
make run-backend

# Terminal 2 - Frontend
make run-frontend
```

#### Option B: Manual

**Terminal 1 - Backend:**
```bash
cd backend
mvn spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 7: Access the Application

Once both servers are running:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080/api
- **WebSocket**: ws://localhost:8080/api/ws

### Step 8: Create First User

1. Open http://localhost:5173 in your browser
2. Click on "Register" or go to http://localhost:5173/register
3. Fill in the registration form:
   - Email: admin@example.com
   - Password: (choose a secure password)
   - Name: Admin User
   - Role: Admin
4. Click "Register"

You can now log in and start using the system!

## Quick Start (All-in-One)

If you want to do everything at once:

```bash
# 1. Install dependencies and build
make setup

# 2. Make sure MySQL is running and configured in application.yml

# 3. Run everything
make run-all
```

## Common Issues and Solutions

### Issue 1: Java Version Error

**Error**: `release version 17 not supported`

**Solution**: The project is configured for Java 11. Verify your Java version:
```bash
java -version
```
Should show Java 11 or higher.

### Issue 2: MySQL Connection Error

**Error**: `Communications link failure` or `Access denied`

**Solutions**:
1. Check if MySQL is running:
   ```bash
   sudo systemctl status mysql  # Linux
   brew services list           # macOS
   ```

2. Verify credentials in `backend/src/main/resources/application.yml`

3. Test connection manually:
   ```bash
   mysql -u root -p
   ```

### Issue 3: Port Already in Use

**Error**: `Port 8080 is already in use` or `Port 5173 is already in use`

**Solutions**:
1. Find and kill the process:
   ```bash
   # Find process using port 8080
   lsof -i :8080
   # Kill it
   kill -9 <PID>
   
   # Or use make command
   make stop
   ```

2. Change ports in configuration:
   - Backend: Edit `backend/src/main/resources/application.yml` → `server.port`
   - Frontend: Edit `frontend/vite.config.ts` → `server.port`

### Issue 4: Frontend Build Errors

**Error**: Module not found or dependency issues

**Solution**:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue 5: Backend Compilation Errors

**Error**: Compilation failures

**Solution**:
```bash
cd backend
mvn clean
mvn install -DskipTests
```

## Makefile Commands Reference

| Command | Description |
|---------|-------------|
| `make help` | Show all available commands |
| `make setup` | Complete setup (install + build) |
| `make install-backend` | Install backend dependencies |
| `make install-frontend` | Install frontend dependencies |
| `make build-backend` | Build backend JAR |
| `make build-frontend` | Build frontend for production |
| `make run-backend` | Run backend server |
| `make run-frontend` | Run frontend dev server |
| `make run-all` | Run both servers |
| `make setup-db` | Setup MySQL database |
| `make test-backend` | Run backend tests |
| `make test-frontend` | Run frontend tests |
| `make clean` | Clean build artifacts |
| `make stop` | Stop running services |

## Development Workflow

1. **Start development servers:**
   ```bash
   make run-all
   ```

2. **Make changes to code** - Both servers will auto-reload

3. **Backend changes**: Spring Boot DevTools will restart automatically

4. **Frontend changes**: Vite will hot-reload in the browser

5. **Stop servers**: Press `Ctrl+C` in terminals or run `make stop`

## Production Build

To build for production:

```bash
# Build backend JAR
make build-backend
# JAR will be at: backend/target/smart-waste-management-1.0.0.jar

# Build frontend
make build-frontend
# Static files will be at: frontend/dist/

# Run backend JAR
cd backend
java -jar target/smart-waste-management-1.0.0.jar
```

## Next Steps

After successful setup:

1. **Create test data:**
   - Register users with different roles (Admin, City Manager, Garbage Collector)
   - Create areas
   - Register IoT devices
   - Create dustbins and assign them to areas

2. **Test IoT integration:**
   - Register an IoT device via admin panel
   - Use the API key to send test data:
     ```bash
     curl -X POST http://localhost:8080/api/iot/data \
       -H "X-API-Key: YOUR_API_KEY" \
       -H "Content-Type: application/json" \
       -d '{"deviceId":"DEVICE-001","binLevel":95.0,"batteryLevel":90.0}'
     ```

3. **Explore features:**
   - Dashboard with statistics
   - Real-time notifications
   - Area and dustbin management
   - Collection logging
   - Analytics

## Support

If you encounter any issues:

1. Check the logs:
   - Backend: Check console output or `backend/logs/`
   - Frontend: Check browser console (F12)

2. Verify all prerequisites are installed correctly

3. Ensure MySQL is running and accessible

4. Check that ports 8080 and 5173 are available

## Project Structure

```
PRABESH/
├── backend/                 # Spring Boot backend
│   ├── src/
│   ├── pom.xml
│   └── target/             # Build output
├── frontend/               # React frontend
│   ├── src/
│   ├── package.json
│   └── dist/              # Production build
├── Makefile               # Build automation
├── SETUP_GUIDE.md         # This file
└── README.md             # Project overview
```

Happy coding! 🚀


