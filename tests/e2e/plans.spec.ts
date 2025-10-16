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

test.describe('Plan Management', () => {
  test('should create a new plan', async ({ page }) => {
    await registerAndLogin(page);

    await page.getByTestId('show-create-plan').click();

    await page.getByTestId('plan-title').fill('My Test Plan');
    await page.getByTestId('plan-description').fill('This is a test plan description');

    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 1);
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);

    await page.getByTestId('plan-start-date').fill(startDate.toISOString().slice(0, 16));
    await page.getByTestId('plan-end-date').fill(endDate.toISOString().slice(0, 16));

    await page.getByTestId('create-plan-submit').click();

    await expect(page.getByRole('heading', { name: 'My Test Plan' })).toBeVisible();
    await expect(page.getByText('This is a test plan description')).toBeVisible();
  });

  test('should list all user plans', async ({ page }) => {
    await registerAndLogin(page);

    await page.getByTestId('show-create-plan').click();
    await page.getByTestId('plan-title').fill('Plan 1');
    await page.getByTestId('plan-description').fill('Description 1');

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);

    await page.getByTestId('plan-start-date').fill(startDate.toISOString().slice(0, 16));
    await page.getByTestId('plan-end-date').fill(endDate.toISOString().slice(0, 16));
    await page.getByTestId('create-plan-submit').click();

    await expect(page.getByRole('heading', { name: 'Plan 1' })).toBeVisible();

    await page.getByTestId('show-create-plan').click();
    await page.getByTestId('plan-title').fill('Plan 2');
    await page.getByTestId('plan-description').fill('Description 2');
    await page.getByTestId('plan-start-date').fill(startDate.toISOString().slice(0, 16));
    await page.getByTestId('plan-end-date').fill(endDate.toISOString().slice(0, 16));
    await page.getByTestId('create-plan-submit').click();

    await expect(page.getByRole('heading', { name: 'Plan 1' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Plan 2' })).toBeVisible();
  });

  test('should update plan status', async ({ page }) => {
    await registerAndLogin(page);

    await page.getByTestId('show-create-plan').click();
    await page.getByTestId('plan-title').fill('Status Test Plan');
    await page.getByTestId('plan-description').fill('Testing status update');

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);

    await page.getByTestId('plan-start-date').fill(startDate.toISOString().slice(0, 16));
    await page.getByTestId('plan-end-date').fill(endDate.toISOString().slice(0, 16));
    await page.getByTestId('create-plan-submit').click();

    await expect(page.getByText('Status: active')).toBeVisible();

    await page.getByRole('button', { name: 'Mark Completed' }).first().click();

    await expect(page.getByText('Status: completed')).toBeVisible();
  });

  test('should delete a plan', async ({ page }) => {
    await registerAndLogin(page);

    await page.getByTestId('show-create-plan').click();
    await page.getByTestId('plan-title').fill('Plan to Delete');
    await page.getByTestId('plan-description').fill('This will be deleted');

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);

    await page.getByTestId('plan-start-date').fill(startDate.toISOString().slice(0, 16));
    await page.getByTestId('plan-end-date').fill(endDate.toISOString().slice(0, 16));
    await page.getByTestId('create-plan-submit').click();

    await expect(page.getByRole('heading', { name: 'Plan to Delete' })).toBeVisible();

    page.on('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: 'Delete' }).first().click();

    await expect(page.getByRole('heading', { name: 'Plan to Delete' })).not.toBeVisible();
  });
});
