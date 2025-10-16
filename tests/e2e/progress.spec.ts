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

test.describe('Progress Tracking', () => {
  test('should add progress to a plan', async ({ page }) => {
    await registerAndLogin(page);
    await createPlan(page, 'Progress Test Plan');

    const addProgressButton = page.locator('[data-testid^="add-progress-"]').first();
    await addProgressButton.click();

    const planId = await addProgressButton
      .getAttribute('data-testid')
      .then((id) => id?.split('-')[2]);

    await page.getByTestId(`progress-percentage-${planId}`).fill('50');
    await page.getByTestId(`progress-notes-${planId}`).fill('Halfway there!');
    await page.getByTestId(`submit-progress-${planId}`).click();

    await expect(page.getByText('50%')).toBeVisible();
    await expect(page.getByText('Halfway there!')).toBeVisible();
  });

  test('should show progress history', async ({ page }) => {
    await registerAndLogin(page);
    await createPlan(page, 'Progress History Plan');

    const addProgressButton = page.locator('[data-testid^="add-progress-"]').first();
    const testId = await addProgressButton.getAttribute('data-testid');
    const planId = testId?.split('-')[2];

    await addProgressButton.click();
    await page.getByTestId(`progress-percentage-${planId}`).fill('25');
    await page.getByTestId(`progress-notes-${planId}`).fill('Quarter done');
    await page.getByTestId(`submit-progress-${planId}`).click();

    await expect(page.getByText('25%')).toBeVisible();
    await expect(page.getByText('Quarter done')).toBeVisible();

    await addProgressButton.click();
    await page.getByTestId(`progress-percentage-${planId}`).fill('75');
    await page.getByTestId(`progress-notes-${planId}`).fill('Almost there');
    await page.getByTestId(`submit-progress-${planId}`).click();

    await expect(page.getByText('25%')).toBeVisible();
    await expect(page.getByText('75%')).toBeVisible();
    await expect(page.getByText('Quarter done')).toBeVisible();
    await expect(page.getByText('Almost there')).toBeVisible();
  });

  test('should validate progress percentage range', async ({ page }) => {
    await registerAndLogin(page);
    await createPlan(page, 'Validation Test Plan');

    const addProgressButton = page.locator('[data-testid^="add-progress-"]').first();
    const testId = await addProgressButton.getAttribute('data-testid');
    const planId = testId?.split('-')[2];

    await addProgressButton.click();

    const percentageInput = page.getByTestId(`progress-percentage-${planId}`);
    await expect(percentageInput).toHaveAttribute('min', '0');
    await expect(percentageInput).toHaveAttribute('max', '100');
  });

  test('should track multiple plans progress independently', async ({ page }) => {
    await registerAndLogin(page);
    await createPlan(page, 'Plan A');
    await createPlan(page, 'Plan B');

    const progressButtons = page.locator('[data-testid^="add-progress-"]');

    await progressButtons.nth(0).click();
    const planAId = await progressButtons
      .nth(0)
      .getAttribute('data-testid')
      .then((id) => id?.split('-')[2]);
    await page.getByTestId(`progress-percentage-${planAId}`).fill('30');
    await page.getByTestId(`progress-notes-${planAId}`).fill('Plan A progress');
    await page.getByTestId(`submit-progress-${planAId}`).click();

    await progressButtons.nth(1).click();
    const planBId = await progressButtons
      .nth(1)
      .getAttribute('data-testid')
      .then((id) => id?.split('-')[2]);
    await page.getByTestId(`progress-percentage-${planBId}`).fill('60');
    await page.getByTestId(`progress-notes-${planBId}`).fill('Plan B progress');
    await page.getByTestId(`submit-progress-${planBId}`).click();

    await expect(page.getByText('Plan A progress')).toBeVisible();
    await expect(page.getByText('Plan B progress')).toBeVisible();
  });
});
