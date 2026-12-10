const { test, expect } = require('@playwright/test');

test.describe.configure({ mode: 'serial' });

test('first run creates the admin account', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Name', { exact: true }).fill('Test Admin');
  await page.getByLabel('Username', { exact: true }).fill('admin');
  await page.getByLabel('PIN (4-6 digits)', { exact: true }).fill('1234');
  await page.getByLabel('Confirm PIN', { exact: true }).fill('1234');
  await page.getByRole('button', { name: 'Create admin account' }).click();
  await expect(page.locator('.topbar')).toContainText('Test Admin');
});

test('wrong PIN is rejected, right PIN signs in', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Username', { exact: true }).fill('admin');
  await page.getByLabel('PIN', { exact: true }).fill('9999');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.locator('#login-error')).not.toBeEmpty();

  await page.getByLabel('PIN', { exact: true }).fill('1234');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.locator('.topbar')).toContainText('Test Admin');
  await page.context().storageState({ path: 'test-results/admin.json' });
});

test('sign out returns to sign in', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Username', { exact: true }).fill('admin');
  await page.getByLabel('PIN', { exact: true }).fill('1234');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
});
