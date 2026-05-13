# Wedding Chimes API

A comprehensive wedding management application built with NestJS backend, featuring event planning, guest management, vendor coordination, task tracking, and expense management.

## Tech Stack

- **Backend Framework**: NestJS with TypeScript
- **Database**: PostgreSQL 15
- **ORM**: Sequelize with sequelize-typescript
- **Validation**: class-validator and class-transformer
- **Containerization**: Docker and Docker Compose
- **Code Quality**: ESLint, Prettier, TypeScript

## Project Structure

```
wedding-chimes/
├── src/
│   ├── config/
│   │   ├── app.conf.ts          # Config factories (httpConfig, dbConfig)
│   │   ├── database.ts          # Additional database configuration
│   │   └── env.conf.ts          # DATABASE_URL parsing utility
│   ├── common/
│   │   ├── models/
│   │   │   ├── index.ts         # Barrel export for all models
│   │   │   └── user.model.ts    # User Sequelize model
│   │   ├── db/
│   │   │   ├── attributes.ts    # DB constants (DATABASE_URL, DATABASE_SCHEMA)
│   │   │   └── transaction-helper.ts  # Transaction wrapper utility
│   │   ├── errors/
│   │   │   └── custom.error.ts  # Base custom error class
│   │   └── filters/
│   │       └── custom-http-error.filter.ts  # Global error filter
│   └── modules/
│       ├── app/
│       │   └── app.module.ts    # Root application module
│       ├── database/
│       │   └── database.module.ts  # Sequelize database module
│       ├── health/
│       │   ├── health.module.ts
│       │   └── health.controller.ts
│       └── users/
│           ├── users.module.ts
│           ├── users.controller.ts
│           ├── users.service.ts
│           ├── users.repository.ts
│           ├── types/
│           │   └── users.dtos.ts
│           └── errors/
│               ├── user-not-found.error.ts
│               └── user-already-exists.error.ts
├── migrations/                    # Database migration files
├── .env.example                 # Environment variables template
├── .env                         # Local environment (gitignored)
├── docker-compose.yml           # PostgreSQL container
├── Dockerfile                   # Application container
└── package.json                 # Dependencies and scripts
```

## Setup Instructions

### Prerequisites

- Node.js >= 20
- npm >= 9
- Docker and Docker Compose
- Git

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd wedding-chimes
npm install
```

### 2. Environment Configuration

Copy the environment template and configure:

```bash
cp .env.example .env
```

Edit `.env` with your preferred settings:
- `PORT`: Application port (default: 3000)
- `DATABASE_URL`: PostgreSQL connection string
- `TEST_DATABASE_URL`: Test database connection string
- `DATABASE_POOL_SIZE`: Database connection pool size

### 3. Start Database

```bash
docker-compose up -d postgres
```

This starts PostgreSQL on port 5433 with the configured credentials.

### 4. Run Database Migrations

```bash
npm run migrations
```

### 5. Start the Application

```bash
# Development mode with hot reload
npm run start:dev

# Production build and run
npm run build
npm run start:prod
```

## Frequently Used Commands

### Development Commands

```bash
# Start development server with hot reload
npm run start:dev

# Start in debug mode
npm run start:debug

# Build the application
npm run build

# Start production server
npm run start:prod
```

### Database Commands

```bash
# Run pending migrations
npm run migrations

# Rollback last migration
npm run migrations:undo

# Create new migration (use --name=migration-name)
npm run migrations:create --name=add-new-field
```

### Code Quality Commands

```bash
# Run linting and type checking
npm run lint

# Format code with Prettier
npm run format

# Type check only
npm run check-types
```

### Docker Commands

```bash
# Start PostgreSQL container
docker-compose up -d postgres

# Stop PostgreSQL container
docker-compose down postgres

# View container logs
docker-compose logs postgres

# Remove container and volumes (WARNING: deletes data)
docker-compose down -v postgres
```

## API Endpoints

### Health Check
- `GET /health` - Application health status

### Users Management
- `POST /users` - Create a new user
- `GET /users` - List users with pagination and search
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id` - Update user by ID
- `DELETE /users/:id` - Soft delete user by ID

### Users API Examples

```bash
# Create user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# List users
curl "http://localhost:3000/users?limit=10&offset=0&search=john"

# Get user by ID
curl "http://localhost:3000/users/uuid-here"

# Update user
curl -X PATCH http://localhost:3000/users/uuid-here \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe"}'

# Delete user
curl -X DELETE http://localhost:3000/users/uuid-here
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Application environment | `development` |
| `PORT` | Application port | `3000` |
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `TEST_DATABASE_URL` | Test database connection string | Required |
| `DATABASE_POOL_SIZE` | Database connection pool size | `5` |

## Database Schema

The application uses PostgreSQL with the following core tables:

- **users** - User accounts and authentication
- **weddings** - Wedding information and details  
- **wedding_users** - User-wedding relationships with roles
- **events** - Events within weddings
- **guests** - Guest lists with RSVP management
- **vendors** - Service providers with categories
- **tasks** - Task management and assignment
- **event_guests** - Event-specific guest invitations with RSVP
- **expenses** - Financial tracking and payments

All tables use UUID primary keys, soft deletes, and audit trails. Check the migration files for detailed schema.

## Development Notes

- Uses soft deletes, transactions, and proper error handling
- Follows NestJS best practices with UUID primary keys
- Event-specific guest management for granular invitation control
- Check migration files for detailed schema and relationships

## Quick Start Guide

For rapid development setup:

```bash
# 1. Clone and setup
git clone <repository-url>
cd wedding-chimes
npm install

# 2. Setup environment
cp .env.example .env
# Edit .env with your database settings

# 3. Start database
docker-compose up -d postgres

# 4. Run migrations
npm run migrations

# 5. Start development server
npm run start:dev
```

The API will be available at `http://localhost:3000` with health check at `/health`.

## Production Deployment

The application includes a `Dockerfile` for containerized deployment:

```bash
# Build Docker image
docker build -t wedding-chimes .

# Run container
docker run -p 3000:3000 --env-file .env wedding-chimes
```

## Contributing

1. Follow the existing code style and patterns
2. Run linting and type checking before committing
3. Add tests for new features
4. Update documentation as needed
