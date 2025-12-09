# Quick Start Guide

## TL;DR - Get Running in 5 Minutes

### Prerequisites Check
```bash
java -version    # Should be 11+
mvn -version     # Should be 3.6+
node -version    # Should be 18+
mysql --version  # Should be 8.0+
```

### 1. Configure Database (One-time setup)

Edit `backend/src/main/resources/application.yml`:
```yaml
spring:
  datasource:
    username: root      # Your MySQL username
    password: root      # Your MySQL password
```

### 2. Install & Run

```bash
# Install dependencies and build
make setup

# Run everything
make run-all
```

### 3. Access Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080/api

### 4. Register First User

1. Go to http://localhost:5173/register
2. Register with role "Admin"
3. Login and start using!

---

## Detailed Steps

### Step 1: Install Dependencies
```bash
make install-backend
make install-frontend
```

### Step 2: Build
```bash
make build-backend
```

### Step 3: Start MySQL
```bash
# Linux
sudo systemctl start mysql

# macOS
brew services start mysql
```

### Step 4: Run
```bash
# Terminal 1
make run-backend

# Terminal 2 (new terminal)
make run-frontend
```

---

## Troubleshooting

**Port in use?**
```bash
make stop
```

**Database connection error?**
- Check MySQL is running: `sudo systemctl status mysql`
- Verify credentials in `application.yml`

**Build errors?**
```bash
make clean
make setup
```

---

## All Make Commands

```bash
make help              # Show all commands
make setup            # Complete setup
make run-all          # Run both servers
make stop             # Stop all services
make clean            # Clean build files
```

For more details, see [SETUP_GUIDE.md](SETUP_GUIDE.md)


