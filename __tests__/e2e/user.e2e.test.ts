import { test, expect } from '@playwright/test';

// Test suite for user management

test.describe('User Management Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should allow a user to update their profile', async ({ page }) => {
    await page.goto('/profile');
    await page.fill('#name', 'Updated User');
    await page.click('button[type="submit"]');
    await expect(page.locator('#name')).toHaveValue('Updated User');
  });

  test('should display user dashboard', async ({ page }) => {
    await expect(page.locator('.dashboard-widget')).toBeVisible();
    await expect(page.locator('#recent-contacts')).toBeVisible();
  });
});