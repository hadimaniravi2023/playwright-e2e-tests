// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('CURA Login Functionality', () => {
  test('Invalid username is rejected', async ({ page }) => {
    // 1. Start from a fresh login form reached through Make Appointment.
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await expect(page.locator('#txt-username')).toBeEmpty();
    await expect(page.locator('#txt-password')).toBeEmpty();

    // 2. Enter an unrecognized username and the valid demo password, then click Login.
    await page.locator('#txt-username').fill('Invalid User');
    await page.locator('#txt-password').fill('ThisIsNotAPassword');
    await expect(page.locator('#txt-username')).toHaveValue('Invalid User');
    await expect(page.locator('#txt-password')).toHaveValue('ThisIsNotAPassword');
    await page.getByRole('button', { name: 'Login' }).click();

    const loginError = page.getByText('Login failed! Please ensure the username and password are valid.');
    await expect(loginError).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
    await expect(page.locator('#txt-username')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeHidden();
  });
});
