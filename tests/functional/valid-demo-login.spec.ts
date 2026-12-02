import { test, expect } from '@playwright/test';

test.describe('CURA Login Functionality', () => {
  test('Valid demo credentials log the user in', async ({ page }) => {
    // 1. Start from the CURA Healthcare home page and click Make Appointment.
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await expect(page.getByText('Please login to make')).toBeVisible();
    await expect(page.getByLabel('Username')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Enter username “John Doe” and password “ThisIsNotAPassword”.
    await page.getByLabel('Username').fill('John Doe');
    await page.getByLabel('Password').fill('ThisIsNotAPassword');
    await expect(page.getByLabel('Username')).toHaveValue('John Doe');
    await expect(page.getByLabel('Password')).toHaveValue('ThisIsNotAPassword');
    await expect(page.locator('#login')).not.toContainText('Login failed!');

    // 3. Click Login.
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
    await expect(page.getByLabel('Username')).toBeHidden();
  });
});
