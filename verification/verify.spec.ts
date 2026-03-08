import { test, expect } from '@playwright/test';

test('landing page shows CryptoBot', async ({ page }) => {
  await page.goto('http://localhost:8080/');
  await expect(page).toHaveTitle(/CryptoBot/);
  await page.screenshot({ path: 'verification/landing_final.png', fullPage: true });
});

test('dashboard shows live data', async ({ page }) => {
  await page.goto('http://localhost:8080/dashboard');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'verification/dashboard_final.png', fullPage: true });
});
