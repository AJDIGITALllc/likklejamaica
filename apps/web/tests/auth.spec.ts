import { test, expect } from '@playwright/test';

test('phone authentication', async ({ page }) => {
  await page.goto('http://localhost:3000/auth');

  // Enter phone number and send OTP
  await page.fill('input[placeholder="+15555550123"]', '+15555551234');
  await page.click('button:has-text("Send code")');

  // Enter OTP and verify
  await page.waitForSelector('input[placeholder="123456"]');
  await page.fill('input[placeholder="123456"]', '123456');
  await page.click('button:has-text("Verify")');

  // Check for redirection to the home page
  await page.waitForURL('http://localhost:3000/');
  expect(page.url()).toBe('http://localhost:3000/');
});
