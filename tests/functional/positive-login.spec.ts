// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('CURA Login Functionality', () => {
  test('Valid demo credentials log the user in', async ({ page }) => {
    // 1. Start from the CURA Healthcare home page and click Make Appointment.
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await expect(page.getByText('Please login to make appointment.')).toBeVisible();
    await expect(page.locator('#txt-username')).toBeVisible();
    await expect(page.locator('#txt-password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Enter username “John Doe” and password “ThisIsNotAPassword”.
    await page.locator('#txt-username').fill('John Doe');
    await page.locator('#txt-password').fill('ThisIsNotAPassword');
    await expect(page.locator('#txt-username')).toHaveValue('John Doe');
    await expect(page.locator('#txt-password')).toHaveValue('ThisIsNotAPassword');
    await expect(page.getByText('Login failed! Please ensure the username and password are valid.')).toBeHidden();

    // 3. Click Login.
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
    await expect(page.locator('#txt-username')).toBeHidden();
  });
});
