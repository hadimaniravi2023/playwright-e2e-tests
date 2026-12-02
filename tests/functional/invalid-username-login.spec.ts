import { test, expect } from '@playwright/test';

test.describe('CURA Login Functionality', () => {
  test('Invalid username is rejected', async ({ page }) => {
    // 1. Start from a fresh login form reached through Make Appointment.
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await expect(page.getByLabel('Username')).toBeEmpty();
    await expect(page.getByLabel('Password')).toBeEmpty();

    // 2. Enter an unrecognized username and the valid demo password, then click Login.
    await page.getByLabel('Username').fill('Invalid User');
    await page.getByLabel('Password').fill('ThisIsNotAPassword');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Login failed! Please ensure the username and password are valid.'),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeHidden();
  });
});
