# Setup Checklist

Use this checklist to ensure you have everything set up correctly.

## Pre-Setup Checklist

- [ ] **Java 11+** installed (`java -version`)
- [ ] **Maven 3.6+** installed (`mvn -version`)
- [ ] **Node.js 18+** installed (`node -version`)
- [ ] **npm** installed (`npm -version`)
- [ ] **MySQL 8.0+** installed and running (`mysql --version`)
- [ ] **Make** installed (`make --version`)

## Setup Steps

### 1. Database Configuration
- [ ] MySQL service is running
- [ ] Updated `backend/src/main/resources/application.yml` with correct:
  - [ ] Database username
  - [ ] Database password
  - [ ] Database URL (if different from default)

### 2. Install Dependencies
- [ ] Run `make install-backend` or `cd backend && mvn clean install`
- [ ] Run `make install-frontend` or `cd frontend && npm install`

### 3. Build Application
- [ ] Run `make build-backend` or `cd backend && mvn clean package`
- [ ] (Optional) Run `make build-frontend` for production build

### 4. Start Services
- [ ] Backend running on http://localhost:8080
- [ ] Frontend running on http://localhost:5173

### 5. Initial Setup
- [ ] Can access frontend at http://localhost:5173
- [ ] Can register a new user
- [ ] Can login with registered user
- [ ] Dashboard loads correctly

## Verification Commands

Run these to verify everything is working:

```bash
# Check all prerequisites
java -version && mvn -version && node -version && npm -version && mysql --version && make --version

# Check if services are running
curl http://localhost:8080/api/auth/login  # Should return error (expected)
curl http://localhost:5173                # Should return HTML

# Check database connection
mysql -u root -p -e "SHOW DATABASES LIKE 'waste_management_db';"
```

## Common Issues

- [ ] Port 8080 available? (`lsof -i :8080`)
- [ ] Port 5173 available? (`lsof -i :5173`)
- [ ] MySQL running? (`sudo systemctl status mysql` or `brew services list`)
- [ ] Firewall blocking ports?
- [ ] Correct Java version? (Should be 11+, not 17)

## Next Steps After Setup

- [ ] Create admin user via registration
- [ ] Create test areas
- [ ] Register IoT devices
- [ ] Create test dustbins
- [ ] Test notification system
- [ ] Explore analytics dashboard

## Quick Reference

```bash
# Complete setup
make setup

# Run everything
make run-all

# Stop everything
make stop

# Clean and rebuild
make clean && make setup
```


