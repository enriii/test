import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should register a new user', async ({ page }) => {
    await page.getByRole('button', { name: 'Register' }).click();

    await page.getByTestId('register-name').fill('Test User');
    await page.getByTestId('register-email').fill(`test${Date.now()}@example.com`);
    await page.getByTestId('register-password').fill('password123');

    await page.getByTestId('register-button').click();

    await expect(page.getByText(/Logged in as:/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
  });

  test('should login with existing user', async ({ page }) => {
    const email = `testuser${Date.now()}@example.com`;
    const password = 'password123';

    await page.getByRole('button', { name: 'Register' }).click();
    await page.getByTestId('register-name').fill('Test User');
    await page.getByTestId('register-email').fill(email);
    await page.getByTestId('register-password').fill(password);
    await page.getByTestId('register-button').click();

    await page.getByRole('button', { name: 'Logout' }).click();

    await page.getByTestId('login-email').fill(email);
    await page.getByTestId('login-password').fill(password);
    await page.getByTestId('login-button').click();

    await expect(page.getByText(/Logged in as:/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.getByTestId('login-email').fill('nonexistent@example.com');
    await page.getByTestId('login-password').fill('wrongpassword');
    await page.getByTestId('login-button').click();

    await expect(page.getByText(/Invalid credentials/)).toBeVisible();
  });

  test('should logout successfully', async ({ page }) => {
    await page.getByRole('button', { name: 'Register' }).click();
    await page.getByTestId('register-name').fill('Test User');
    await page.getByTestId('register-email').fill(`test${Date.now()}@example.com`);
    await page.getByTestId('register-password').fill('password123');
    await page.getByTestId('register-button').click();

    await expect(page.getByText(/Logged in as:/)).toBeVisible();

    await page.getByRole('button', { name: 'Logout' }).click();

    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
    await expect(page.getByTestId('login-email')).toBeVisible();
  });
});
