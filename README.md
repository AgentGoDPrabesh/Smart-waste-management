# Smart Waste Management System

A full-stack IoT-based waste management system that monitors dustbin levels in real-time and automatically notifies garbage collectors when bins exceed 90% capacity.

## Technology Stack

- **Backend**: Java Spring Boot 2.7.18 (Java 11 compatible)
- **Frontend**: React 18+ with TypeScript
- **Database**: MySQL 8.0
- **Build Tools**: Maven (Backend), Vite (Frontend)
- **Additional**: WebSocket (STOMP), JWT (authentication)

## Features

- Real-time dustbin level monitoring via IoT devices
- Automatic notifications when bins exceed 90% capacity
- Role-based access control (Admin, City Manager, Garbage Collector)
- Area management and collector assignment
- Collection logging and history
- Analytics dashboard with charts
- WebSocket-based real-time updates

## Prerequisites

- **Java 11 or higher** (JDK)
- **Maven 3.6+**
- **Node.js 18+ and npm**
- **MySQL 8.0+**
- **Make** (optional, for using Makefile)

## Quick Start

### Using Makefile (Recommended)

1. **Configure database** in `backend/src/main/resources/application.yml`:
   ```yaml
   spring:
     datasource:
       username: root      # Your MySQL username
       password: root      # Your MySQL password
   ```

2. **Install and run everything:**
   ```bash
   make setup      # Install dependencies and build
   make run-all    # Run both backend and frontend
   ```

3. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8080/api

### Manual Setup

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed step-by-step instructions.

**Quick commands:**
```bash
# Backend
cd backend
mvn clean install
mvn spring-boot:run

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

## Database Schema

The application automatically creates the following tables:
- `users` - User accounts
- `areas` - City zones/areas
- `dustbins` - Bin information
- `notifications` - Alert records
- `collection_logs` - Collection history
- `iot_devices` - Device registry

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Dustbins
- `GET /api/dustbins` - Get all dustbins
- `GET /api/dustbins/{id}` - Get dustbin by ID
- `POST /api/dustbins` - Create dustbin (Admin/Manager only)
- `PUT /api/dustbins/{id}` - Update dustbin (Admin/Manager only)
- `DELETE /api/dustbins/{id}` - Delete dustbin (Admin only)

### Areas
- `GET /api/areas` - Get all areas
- `GET /api/areas/{id}` - Get area by ID
- `POST /api/areas` - Create area (Admin/Manager only)
- `PUT /api/areas/{id}` - Update area (Admin/Manager only)
- `DELETE /api/areas/{id}` - Delete area (Admin only)

### Notifications
- `GET /api/notifications` - Get all notifications
- `GET /api/notifications/pending` - Get pending notifications
- `PUT /api/notifications/{id}/read` - Mark as read
- `PUT /api/notifications/{id}/resolve` - Mark as resolved

### IoT Devices
- `POST /api/iot/data` - Receive IoT data (API key authentication)
- `POST /api/iot/register` - Register new device (Admin only)
- `GET /api/iot/devices` - Get all devices (Admin only)
- `PUT /api/iot/devices/{id}/status` - Update device status (Admin only)

### Collection Logs
- `GET /api/collection-logs` - Get all logs
- `POST /api/collection-logs` - Create collection log

## IoT Device Integration

To integrate an IoT device:

1. Register the device via the admin panel or API
2. Use the provided API key in the `X-API-Key` header
3. Send bin level data to `POST /api/iot/data`:
```json
{
  "deviceId": "DEVICE-001",
  "binLevel": 85.5,
  "batteryLevel": 90.0,
  "timestamp": 1234567890
}
```

The system will automatically:
- Update the dustbin level
- Create notifications if level exceeds 90%
- Broadcast updates via WebSocket

## User Roles

- **ADMIN**: Full system access, device management
- **CITY_MANAGER**: Area and dustbin management, analytics
- **GARBAGE_COLLECTOR**: View assigned bins, receive notifications, log collections

## Security

- JWT-based authentication
- Role-based authorization
- API key authentication for IoT devices
- Password hashing with BCrypt
- CORS configuration

## Development

### Backend
- Main application: `src/main/java/com/wastemanagement/WasteManagementApplication.java`
- Controllers: `src/main/java/com/wastemanagement/controller/`
- Services: `src/main/java/com/wastemanagement/service/`
- Entities: `src/main/java/com/wastemanagement/entity/`

### Frontend
- Main app: `src/App.tsx`
- Pages: `src/pages/`
- Components: `src/components/`
- Services: `src/services/api.ts`

## License

This project is for educational purposes.

