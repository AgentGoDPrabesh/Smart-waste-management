.PHONY: help install-backend install-frontend build-backend build-frontend run-backend run-frontend run-all stop clean setup-db test

# Colors for output
GREEN  := $(shell tput -Txterm setaf 2)
YELLOW := $(shell tput -Txterm setaf 3)
RESET  := $(shell tput -Txterm sgr0)

help: ## Show this help message
	@echo "$(GREEN)Smart Waste Management System - Makefile Commands$(RESET)"
	@echo ""
	@echo "$(YELLOW)Setup Commands:$(RESET)"
	@echo "  make setup          - Complete setup (install dependencies, build)"
	@echo "  make install-backend - Install backend dependencies (Maven)"
	@echo "  make install-frontend - Install frontend dependencies (npm)"
	@echo ""
	@echo "$(YELLOW)Build Commands:$(RESET)"
	@echo "  make build-backend  - Build backend JAR file"
	@echo "  make build-frontend - Build frontend for production"
	@echo "  make build-all     - Build both backend and frontend"
	@echo ""
	@echo "$(YELLOW)Run Commands:$(RESET)"
	@echo "  make run-backend   - Run backend server (port 8080)"
	@echo "  make run-frontend  - Run frontend dev server (port 5173)"
	@echo "  make run-all       - Run both backend and frontend"
	@echo ""
	@echo "$(YELLOW)Database Commands:$(RESET)"
	@echo "  make setup-db      - Setup MySQL database (requires MySQL running)"
	@echo "  make check-db      - Check database connection"
	@echo ""
	@echo "$(YELLOW)Test Commands:$(RESET)"
	@echo "  make test-backend  - Run backend tests"
	@echo "  make test-frontend - Run frontend tests"
	@echo ""
	@echo "$(YELLOW)Utility Commands:$(RESET)"
	@echo "  make clean         - Clean build artifacts"
	@echo "  make stop          - Stop running services"
	@echo "  make logs-backend  - View backend logs"
	@echo ""

# Default target
.DEFAULT_GOAL := help

# Setup commands
setup: install-backend install-frontend build-backend ## Complete setup
	@echo "$(GREEN)✓ Setup complete!$(RESET)"
	@echo "$(YELLOW)Next steps:$(RESET)"
	@echo "  1. Configure database in backend/src/main/resources/application.yml"
	@echo "  2. Run 'make setup-db' to create database"
	@echo "  3. Run 'make run-all' to start the application"

install-backend: ## Install backend dependencies
	@echo "$(YELLOW)Installing backend dependencies...$(RESET)"
	cd backend && mvn clean install -DskipTests
	@echo "$(GREEN)✓ Backend dependencies installed$(RESET)"

install-frontend: ## Install frontend dependencies
	@echo "$(YELLOW)Installing frontend dependencies...$(RESET)"
	cd frontend && npm install
	@echo "$(GREEN)✓ Frontend dependencies installed$(RESET)"

# Build commands
build-backend: ## Build backend JAR
	@echo "$(YELLOW)Building backend...$(RESET)"
	cd backend && mvn clean package -DskipTests
	@echo "$(GREEN)✓ Backend built successfully$(RESET)"
	@echo "$(YELLOW)JAR location: backend/target/smart-waste-management-1.0.0.jar$(RESET)"

build-frontend: ## Build frontend for production
	@echo "$(YELLOW)Building frontend...$(RESET)"
	cd frontend && npm run build
	@echo "$(GREEN)✓ Frontend built successfully$(RESET)"

build-all: build-backend build-frontend ## Build both backend and frontend

# Run commands
run-backend: ## Run backend server
	@echo "$(YELLOW)Starting backend server...$(RESET)"
	@echo "$(GREEN)Backend will run on http://localhost:8080$(RESET)"
	cd backend && mvn spring-boot:run

run-frontend: ## Run frontend dev server
	@echo "$(YELLOW)Starting frontend dev server...$(RESET)"
	@echo "$(GREEN)Frontend will run on http://localhost:5173$(RESET)"
	cd frontend && npm run dev

run-all: ## Run both backend and frontend
	@echo "$(YELLOW)Starting both backend and frontend...$(RESET)"
	@echo "$(GREEN)Backend: http://localhost:8080$(RESET)"
	@echo "$(GREEN)Frontend: http://localhost:5173$(RESET)"
	@echo "$(YELLOW)Press Ctrl+C to stop both services$(RESET)"
	@trap 'kill 0' EXIT; \
	cd backend && mvn spring-boot:run & \
	cd frontend && npm run dev & \
	wait

# Database commands
setup-db: ## Setup MySQL database
	@echo "$(YELLOW)Setting up database...$(RESET)"
	@echo "$(YELLOW)Note: Make sure MySQL is running and credentials are correct in application.yml$(RESET)"
	@read -p "MySQL username [root]: " username; \
	read -sp "MySQL password: " password; \
	echo ""; \
	mysql -u $$username -p$$password -e "CREATE DATABASE IF NOT EXISTS waste_management_db;" || \
	echo "$(YELLOW)Database will be created automatically on first run$(RESET)"
	@echo "$(GREEN)✓ Database setup complete$(RESET)"

check-db: ## Check database connection
	@echo "$(YELLOW)Checking database connection...$(RESET)"
	@cd backend && mvn spring-boot:run -Dspring-boot.run.arguments="--spring.jpa.hibernate.ddl-auto=validate" || \
	echo "$(YELLOW)Make sure MySQL is running and credentials are correct$(RESET)"

# Test commands
test-backend: ## Run backend tests
	@echo "$(YELLOW)Running backend tests...$(RESET)"
	cd backend && mvn test
	@echo "$(GREEN)✓ Backend tests completed$(RESET)"

test-frontend: ## Run frontend tests
	@echo "$(YELLOW)Running frontend tests...$(RESET)"
	cd frontend && npm test
	@echo "$(GREEN)✓ Frontend tests completed$(RESET)"

# Utility commands
clean: ## Clean build artifacts
	@echo "$(YELLOW)Cleaning build artifacts...$(RESET)"
	cd backend && mvn clean
	cd frontend && rm -rf node_modules dist
	@echo "$(GREEN)✓ Clean complete$(RESET)"

stop: ## Stop running services
	@echo "$(YELLOW)Stopping services...$(RESET)"
	@pkill -f "spring-boot:run" || true
	@pkill -f "vite" || true
	@echo "$(GREEN)✓ Services stopped$(RESET)"

logs-backend: ## View backend logs
	@echo "$(YELLOW)Backend logs (if running):$(RESET)"
	@tail -f backend/logs/*.log 2>/dev/null || echo "$(YELLOW)No log files found$(RESET)"

# Quick start
quick-start: setup run-all ## Quick start (setup + run all)


