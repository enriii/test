# Development Guide

This document provides detailed information for developers working on this project.

## Quick Start

```bash
# Install dependencies
bun install

# Install Playwright browsers (first time only)
bunx playwright install --with-deps

# Start development server
bun run dev

# In another terminal, run tests
bun run test:e2e
```

## Development Workflow

### 1. Setting Up Your Environment

Before you begin, ensure you have:

- Bun v1.0.0+ installed
- A modern code editor (VS Code recommended)
- Git configured

### 2. Making Changes

1. **Create a feature branch:**

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Start the dev server:**

   ```bash
   bun run dev
   ```

   This starts the server with hot reloading enabled.

3. **Make your changes** to the codebase

4. **Run tests frequently:**

   ```bash
   # Run specific test file
   bunx playwright test tests/e2e/auth.spec.ts

   # Run all E2E tests
   bun run test:e2e

   # Run in UI mode for debugging
   bun run test:e2e:ui
   ```

### 3. Code Quality Checks

Before committing, ensure your code passes all quality checks:

```bash
# Run all checks
bun run lint
bun run format:check
bun run typecheck
bun run test:e2e

# Auto-fix formatting
bun run format
```

### 4. Commit and Push

```bash
git add .
git commit -m "feat: description of your changes"
git push origin feature/your-feature-name
```

## Project Architecture

### Backend Structure

The backend follows a modular route-based architecture:

```
src/
├── server.ts           # Main entry point, registers plugins and routes
├── types.ts            # Shared TypeScript types
├── db.ts               # In-memory database (simple Map-based storage)
└── routes/
    ├── auth.ts         # Authentication logic
    ├── plans.ts        # Plan CRUD operations
    ├── progress.ts     # Progress tracking
    └── bookings.ts     # Booking management
```

### Frontend Structure

The frontend is a simple single-page application:

```
public/
├── index.html          # UI layout and structure
└── app.js              # Client-side logic and API calls
```

### Test Structure

E2E tests are organized by feature:

```
tests/e2e/
├── auth.spec.ts        # Authentication flows
├── plans.spec.ts       # Plan management
├── progress.spec.ts    # Progress tracking
└── bookings.spec.ts    # Booking operations
```

## Adding New Features

### Adding a New API Endpoint

1. **Define the type** in `src/types.ts`:

   ```typescript
   export interface NewFeature {
     id: string;
     userId: string;
     // ... other fields
   }
   ```

2. **Add database storage** in `src/db.ts`:

   ```typescript
   export const newFeatures = new Map<string, NewFeature>();
   ```

3. **Create a route file** in `src/routes/`:

   ```typescript
   // src/routes/newfeature.ts
   import { FastifyInstance } from 'fastify';

   export async function newFeatureRoutes(fastify: FastifyInstance) {
     fastify.get(
       '/',
       {
         onRequest: [fastify.authenticate],
       },
       async (request, reply) => {
         // Implementation
       }
     );
   }
   ```

4. **Register the route** in `src/server.ts`:

   ```typescript
   import { newFeatureRoutes } from './routes/newfeature';

   await fastify.register(newFeatureRoutes, { prefix: '/api/newfeature' });
   ```

5. **Add frontend UI** in `public/index.html` and `public/app.js`

6. **Write E2E tests** in `tests/e2e/newfeature.spec.ts`

### Writing E2E Tests

Follow this pattern for new E2E tests:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup (e.g., login)
    await page.goto('/');
    // ... authentication logic
  });

  test('should perform action', async ({ page }) => {
    // Arrange
    await page.getByTestId('some-button').click();

    // Act
    await page.getByTestId('input-field').fill('test data');
    await page.getByTestId('submit-button').click();

    // Assert
    await expect(page.getByText('Success')).toBeVisible();
  });
});
```

**Best Practices:**

- Use `data-testid` attributes for reliable selectors
- Create helper functions for common actions (login, create plan, etc.)
- Test both happy paths and error cases
- Keep tests independent and isolated

## Debugging

### Debugging the Backend

1. **View logs:**

   ```bash
   bun run dev
   ```

   Fastify's logger will output all requests and errors.

2. **Add breakpoints:**
   Use VS Code debugger with this configuration (`.vscode/launch.json`):
   ```json
   {
     "version": "0.2.0",
     "configurations": [
       {
         "type": "bun",
         "request": "launch",
         "name": "Debug Server",
         "program": "${workspaceFolder}/src/server.ts"
       }
     ]
   }
   ```

### Debugging E2E Tests

1. **Run tests in UI mode:**

   ```bash
   bun run test:e2e:ui
   ```

   This opens Playwright's UI where you can step through tests.

2. **Run tests in headed mode:**

   ```bash
   bun run test:e2e:headed
   ```

3. **Debug a specific test:**

   ```bash
   bunx playwright test tests/e2e/auth.spec.ts --debug
   ```

4. **View test report:**
   ```bash
   bunx playwright show-report
   ```

## Database

Currently, the project uses an in-memory database (Map-based) for simplicity. This means:

- Data is lost when the server restarts
- No data persistence between test runs
- Suitable for development and testing only

### Migrating to a Real Database

To add a real database (e.g., PostgreSQL, SQLite):

1. Install database client:

   ```bash
   bun add pg  # or better-sqlite3
   ```

2. Create a database connection module
3. Replace Map operations in `src/db.ts` with database queries
4. Add migrations system
5. Update tests to reset database state between runs

## Performance Considerations

### Backend

- In-memory storage is fast but limited
- JWT validation happens on every authenticated request
- Consider adding caching for frequently accessed data

### Frontend

- Vanilla JS keeps bundle size minimal
- API calls are not cached - consider adding a state management solution
- No optimistic updates - UI waits for server responses

### Tests

- Tests run sequentially in CI for stability
- Each test creates a new user to avoid conflicts
- Consider adding test fixtures for faster setup

## Common Issues

### Playwright Browser Download Fails

**Solution:**

```bash
bunx playwright install --with-deps
```

### Port Already in Use

**Solution:**

```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Tests Fail Due to Timing Issues

**Solution:**

- Use Playwright's auto-waiting features
- Avoid hard-coded `setTimeout` calls
- Use `waitForSelector` or `waitForLoadState` when needed

### JWT Token Expired

**Solution:**

- Tokens don't expire in this implementation
- If adding expiration, ensure refresh token flow is implemented

## Resources

- [Bun Documentation](https://bun.sh/docs)
- [Fastify Documentation](https://fastify.dev/)
- [Playwright Documentation](https://playwright.dev/)
- [Zod Documentation](https://zod.dev/)

## Getting Help

If you encounter issues:

1. Check this documentation
2. Review existing tests for examples
3. Check the GitHub issues
4. Ask in team chat/discussions
