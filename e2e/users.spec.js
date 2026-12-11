const { test, expect } = require('@playwright/test');

test('admin manages an operator', async ({ page }) => {
  await page.goto('/#/users');
  const form = page.locator('#add-user-form');
  await form.getByLabel('Name', { exact: true }).fill('Ravi Operator');
  await form.getByLabel('Username', { exact: true }).fill('ravi');
  await form.getByLabel('PIN (4-6 digits)', { exact: true }).fill('4321');
  await form.getByLabel('Confirm PIN', { exact: true }).fill('4321');
  await form.getByRole('button', { name: 'Add user' }).click();

  const row = page.locator('tr[data-username="ravi"]');
  await expect(row).toContainText('operator');

  await row.getByRole('button', { name: 'Reset PIN' }).click();
  await row.getByPlaceholder('New PIN').fill('5678');
  await row.getByPlaceholder('Confirm PIN').fill('5678');
  await row.getByRole('button', { name: 'Save' }).click();
  await expect(row.getByRole('button', { name: 'Reset PIN' })).toBeVisible();

  await row.getByRole('button', { name: 'Disable' }).click();
  await expect(row).toContainText('disabled');
  await row.getByRole('button', { name: 'Enable' }).click();
  await expect(row.getByRole('button', { name: 'Disable' })).toBeVisible();
});

test.describe('as operator', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('operator has no Users tab', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Username', { exact: true }).fill('ravi');
    await page.getByLabel('PIN', { exact: true }).fill('5678');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.locator('.topbar')).toContainText('Ravi Operator');
    await expect(page.locator('.topbar nav')).not.toContainText('Users');
  });
});
