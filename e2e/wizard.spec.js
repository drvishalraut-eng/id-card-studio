const { test, expect } = require('@playwright/test');

test('add an employee and see the card preview', async ({ page }) => {
  await page.goto('/#/wizard');
  await page.locator('#client-select').selectOption({ label: 'Helios Material Handling' });

  await page.getByRole('button', { name: '2. Employees' }).click();
  await page.getByLabel('Employee ID', { exact: true }).fill('E2E001');
  await page.getByLabel('Name', { exact: true }).fill('Asha Patil');
  await page.getByLabel('Role', { exact: true }).fill('Forklift operator');
  await page.locator('#ae-client').selectOption({ label: 'Helios Material Handling' });
  await page.getByLabel('Join date', { exact: true }).fill('2026-09-01');
  await page.getByRole('button', { name: 'Add employee' }).click();

  await expect(page.locator('#employees-table')).toContainText('E2E001');
  const card = page.locator('.wizard-preview');
  await expect(card.locator('h1')).toHaveText('Asha Patil');
  await expect(card).toContainText('E2E001');
  await expect(page.locator('#preview-counter')).toContainText('Asha Patil');
});
