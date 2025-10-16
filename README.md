# E2E Integration & QA Project

A full-stack application with comprehensive end-to-end testing using Playwright, featuring authentication, plan management, progress tracking, and booking functionality.

## Tech Stack

- **Runtime**: Bun
- **Backend**: Fastify (REST API)
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Testing**: Playwright for E2E tests
- **Validation**: Zod
- **Authentication**: JWT (via @fastify/jwt)

## Features

### Authentication

- User registration with email/password
- User login with JWT token generation
- Protected routes with JWT verification
- User profile retrieval

### Plan Management

- Create plans with title, description, and date range
- List all user plans
- Update plan status (active, completed, cancelled)
- Delete plans

### Progress Tracking

- Add progress entries to plans
- Track percentage completion (0-100%)
- Add notes to progress entries
- View progress history for each plan

### Bookings

- Create bookings for plans
- Specify date and duration
- Update booking status (pending, confirmed, cancelled)
- Delete bookings

## Project Structure

```
.
├── src/
│   ├── server.ts           # Main Fastify server
│   ├── types.ts            # TypeScript type definitions
│   ├── db.ts               # In-memory database
│   └── routes/
│       ├── auth.ts         # Authentication routes
│       ├── plans.ts        # Plan management routes
│       ├── progress.ts     # Progress tracking routes
│       └── bookings.ts     # Booking routes
├── public/
│   ├── index.html          # Frontend HTML
│   └── app.js              # Frontend JavaScript
├── tests/
│   └── e2e/
│       ├── auth.spec.ts    # Authentication E2E tests
│       ├── plans.spec.ts   # Plan management E2E tests
│       ├── progress.spec.ts # Progress tracking E2E tests
│       └── bookings.spec.ts # Booking E2E tests
├── package.json
├── tsconfig.json
├── playwright.config.ts
└── README.md
```

## Environment Setup

### Prerequisites

- [Bun](https://bun.sh/) v1.0.0 or higher
- Node.js v18+ (for Playwright)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:

```bash
bun install
```

3. Install Playwright browsers:

```bash
bunx playwright install --with-deps
```

### Environment Variables

Create a `.env` file in the project root (optional):

```env
PORT=3000
JWT_SECRET=your-secret-key-change-in-production
```

## Development

### Start Development Server

Run the server in watch mode:

```bash
bun run dev
```

The server will start on `http://localhost:3000`.

### Build for Production

```bash
bun run build
```

### Run Production Server

```bash
bun run start
```

## Testing

### Run E2E Tests

```bash
bun run test:e2e
```

### Run E2E Tests in UI Mode

```bash
bun run test:e2e:ui
```

### Run E2E Tests in Headed Mode

```bash
bun run test:e2e:headed
```

### Run Unit Tests

```bash
bun test
```

## Code Quality

### Linting

```bash
bun run lint
```

### Format Code

```bash
bun run format
```

### Check Formatting

```bash
bun run format:check
```

### Type Checking

```bash
bun run typecheck
```

## API Documentation

### Authentication Endpoints

#### POST `/api/auth/register`

Register a new user.

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "jwt-token",
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### POST `/api/auth/login`

Login with existing credentials.

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "jwt-token",
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### GET `/api/auth/me`

Get current user profile (requires authentication).

**Headers:**

```
Authorization: Bearer <token>
```

**Response:**

```json
{
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Plan Endpoints

All plan endpoints require authentication.

#### GET `/api/plans`

Get all plans for the authenticated user.

#### GET `/api/plans/:id`

Get a specific plan by ID.

#### POST `/api/plans`

Create a new plan.

**Request Body:**

```json
{
  "title": "My Plan",
  "description": "Plan description",
  "startDate": "2024-01-01T00:00:00.000Z",
  "endDate": "2024-12-31T23:59:59.999Z"
}
```

#### PATCH `/api/plans/:id`

Update a plan.

**Request Body:**

```json
{
  "title": "Updated Title",
  "status": "completed"
}
```

#### DELETE `/api/plans/:id`

Delete a plan.

### Progress Endpoints

All progress endpoints require authentication.

#### GET `/api/progress/plan/:planId`

Get all progress entries for a specific plan.

#### GET `/api/progress/:id`

Get a specific progress entry by ID.

#### POST `/api/progress`

Create a new progress entry.

**Request Body:**

```json
{
  "planId": "plan-id",
  "percentage": 50,
  "notes": "Halfway there!"
}
```

### Booking Endpoints

All booking endpoints require authentication.

#### GET `/api/bookings`

Get all bookings for the authenticated user.

#### GET `/api/bookings/:id`

Get a specific booking by ID.

#### POST `/api/bookings`

Create a new booking.

**Request Body:**

```json
{
  "planId": "plan-id",
  "date": "2024-06-01T10:00:00.000Z",
  "duration": 60
}
```

#### PATCH `/api/bookings/:id`

Update a booking.

**Request Body:**

```json
{
  "status": "confirmed",
  "duration": 90
}
```

#### DELETE `/api/bookings/:id`

Delete a booking.

## CI/CD

The project includes configuration for CI/CD pipelines. Tests should be run in CI with:

```bash
CI=true bun run test:e2e
```

This will:

- Disable test parallelization in CI
- Enable 2 retries for flaky tests
- Start a fresh server for each test run

## Contributing

1. Create a feature branch
2. Make your changes
3. Ensure all tests pass
4. Run linting and formatting
5. Submit a pull request

## License

MIT
