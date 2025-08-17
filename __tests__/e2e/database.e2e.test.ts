import { test, expect } from '@playwright/test';

test('end-to-end contact creation', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.fill('#email', 'test@example.com');
  await page.fill('#password', 'securepassword');
  await page.click('button[type="submit"]');

  await page.waitForNavigation();
  await page.click('a[href="/contacts"]');
  await page.click('button#addContact');
  await page.fill('#name', 'Charlie Brown');
  await page.fill('#phone', '5555555555');
  await page.fill('#email', 'charlie@example.com');
  await page.click('button[type="submit"]');

  const contactName = await page.textContent('.contact-name');
  expect(contactName).toBe('Charlie Brown');
});