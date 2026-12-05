// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('CURA Login Functionality', () => {
  test('Failed login followed by valid login succeeds', async ({ page }) => {
    // 1. Start from a fresh login form reached through Make Appointment.
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await expect(page.getByText('Please login to make appointment.')).toBeVisible();
    await expect(page.locator('#txt-username')).toBeVisible();
    await expect(page.locator('#txt-username')).toHaveValue('');
    await expect(page.locator('#txt-password')).toHaveValue('');
    await expect(page.getByText('Login failed! Please ensure the username and password are valid.')).toBeHidden();

    // 2. Submit invalid credentials and verify the login failure message.
    await page.locator('#txt-username').fill('Invalid User');
    await page.locator('#txt-password').fill('ThisIsNotAPassword');
    await expect(page.locator('#txt-username')).toHaveValue('Invalid User');
    await expect(page.locator('#txt-password')).toHaveValue('ThisIsNotAPassword');
    await page.getByRole('button', { name: 'Login' }).click();
    const loginError = page.getByText('Login failed! Please ensure the username and password are valid.');
    await expect(loginError).toBeVisible();
    await expect(page.locator('#txt-username')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeHidden();

    // 3. Replace both fields with the valid demo username and password and click Login.
    await page.locator('#txt-username').fill('John Doe');
    await page.locator('#txt-password').fill('ThisIsNotAPassword');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
    await expect(page.locator('#txt-username')).toBeHidden();
    await expect(loginError).toBeHidden();
  });
});
