import { test, expect } from '@playwright/test';

async function registerAndLogin(page: any) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByTestId('register-name').fill('Test User');
  await page.getByTestId('register-email').fill(`test${Date.now()}@example.com`);
  await page.getByTestId('register-password').fill('password123');
  await page.getByTestId('register-button').click();
  await expect(page.getByText(/Logged in as:/)).toBeVisible();
}

async function createPlan(page: any, title: string) {
  await page.getByTestId('show-create-plan').click();
  await page.getByTestId('plan-title').fill(title);
  await page.getByTestId('plan-description').fill('Test description');

  const startDate = new Date();
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 7);

  await page.getByTestId('plan-start-date').fill(startDate.toISOString().slice(0, 16));
  await page.getByTestId('plan-end-date').fill(endDate.toISOString().slice(0, 16));
  await page.getByTestId('create-plan-submit').click();

  await expect(page.getByRole('heading', { name: title })).toBeVisible();
}

test.describe('Bookings', () => {
  test('should create a new booking', async ({ page }) => {
    await registerAndLogin(page);
    await createPlan(page, 'Booking Test Plan');

    await page.getByTestId('show-create-booking').click();

    await page.getByTestId('booking-plan').selectOption({ index: 1 });

    const bookingDate = new Date();
    bookingDate.setDate(bookingDate.getDate() + 2);
    await page.getByTestId('booking-date').fill(bookingDate.toISOString().slice(0, 16));

    await page.getByTestId('booking-duration').fill('60');

    await page.getByTestId('create-booking-submit').click();

    await expect(page.getByText(/Booking for Plan:/)).toBeVisible();
    await expect(page.getByText('Duration: 60 minutes')).toBeVisible();
    await expect(page.getByText('Status: pending')).toBeVisible();
  });

  test('should list all bookings', async ({ page }) => {
    await registerAndLogin(page);
    await createPlan(page, 'Multi Booking Plan');

    await page.getByTestId('show-create-booking').click();
    await page.getByTestId('booking-plan').selectOption({ index: 1 });

    const date1 = new Date();
    date1.setDate(date1.getDate() + 1);
    await page.getByTestId('booking-date').fill(date1.toISOString().slice(0, 16));
    await page.getByTestId('booking-duration').fill('30');
    await page.getByTestId('create-booking-submit').click();

    await expect(page.getByText('Duration: 30 minutes')).toBeVisible();

    await page.getByTestId('show-create-booking').click();
    await page.getByTestId('booking-plan').selectOption({ index: 1 });

    const date2 = new Date();
    date2.setDate(date2.getDate() + 3);
    await page.getByTestId('booking-date').fill(date2.toISOString().slice(0, 16));
    await page.getByTestId('booking-duration').fill('90');
    await page.getByTestId('create-booking-submit').click();

    await expect(page.getByText('Duration: 30 minutes')).toBeVisible();
    await expect(page.getByText('Duration: 90 minutes')).toBeVisible();
  });

  test('should confirm a booking', async ({ page }) => {
    await registerAndLogin(page);
    await createPlan(page, 'Confirm Booking Plan');

    await page.getByTestId('show-create-booking').click();
    await page.getByTestId('booking-plan').selectOption({ index: 1 });

    const bookingDate = new Date();
    bookingDate.setDate(bookingDate.getDate() + 2);
    await page.getByTestId('booking-date').fill(bookingDate.toISOString().slice(0, 16));
    await page.getByTestId('booking-duration').fill('45');
    await page.getByTestId('create-booking-submit').click();

    const confirmButton = page.locator('[data-testid^="confirm-booking-"]').first();
    await confirmButton.click();

    await expect(page.getByText('Status: confirmed')).toBeVisible();
  });

  test('should cancel a booking', async ({ page }) => {
    await registerAndLogin(page);
    await createPlan(page, 'Cancel Booking Plan');

    await page.getByTestId('show-create-booking').click();
    await page.getByTestId('booking-plan').selectOption({ index: 1 });

    const bookingDate = new Date();
    bookingDate.setDate(bookingDate.getDate() + 2);
    await page.getByTestId('booking-date').fill(bookingDate.toISOString().slice(0, 16));
    await page.getByTestId('booking-duration').fill('45');
    await page.getByTestId('create-booking-submit').click();

    await expect(page.getByText('Status: pending')).toBeVisible();
    await page.getByRole('button', { name: 'Cancel' }).first().click();
    await page.waitForTimeout(500);

    await expect(page.getByText('Status: cancelled')).toBeVisible();
  });

  test('should delete a booking', async ({ page }) => {
    await registerAndLogin(page);
    await createPlan(page, 'Delete Booking Plan');

    await page.getByTestId('show-create-booking').click();
    await page.getByTestId('booking-plan').selectOption({ index: 1 });

    const bookingDate = new Date();
    bookingDate.setDate(bookingDate.getDate() + 2);
    await page.getByTestId('booking-date').fill(bookingDate.toISOString().slice(0, 16));
    await page.getByTestId('booking-duration').fill('45');
    await page.getByTestId('create-booking-submit').click();

    const bookingElement = page.locator('[data-testid^="booking-"]').first();
    await expect(bookingElement).toBeVisible();
    await expect(page.getByText('Duration: 45 minutes')).toBeVisible();

    page.once('dialog', (dialog) => {
      expect(dialog.message()).toContain('delete');
      dialog.accept();
    });
    await page.getByRole('button', { name: 'Delete' }).first().click();

    await expect(bookingElement).not.toBeVisible({ timeout: 10000 });
  });

  test('should require a plan to create booking', async ({ page }) => {
    await registerAndLogin(page);

    await page.getByTestId('show-create-booking').click();

    const bookingDate = new Date();
    bookingDate.setDate(bookingDate.getDate() + 2);
    await page.getByTestId('booking-date').fill(bookingDate.toISOString().slice(0, 16));
    await page.getByTestId('booking-duration').fill('60');

    page.on('dialog', (dialog) => {
      expect(dialog.message()).toContain('select a plan');
      dialog.accept();
    });

    await page.getByTestId('create-booking-submit').click();
  });
});
