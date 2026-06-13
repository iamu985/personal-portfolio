/**
 * End-to-end tests for the homepage.
 */

import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('renders the business card and hero', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: 'Card navigation' })).toBeVisible();
  });

  test('flips the business card when the flip control is clicked', async ({ page }) => {
    await page.goto('/');
    const flipButton = page.getByRole('button', { name: 'Show card back' }).first();
    await flipButton.click();
    await expect(page.getByRole('button', { name: 'Show card front' }).first()).toBeVisible();
  });

  test('exposes Person JSON-LD structured data', async ({ page }) => {
    await page.goto('/');
    const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(jsonLd).toContain('"@type":"Person"');
  });

  test('includes Open Graph image meta', async ({ page }) => {
    await page.goto('/');
    const ogImage = page.locator('meta[property="og:image"]');
    await expect(ogImage).toHaveAttribute('content', /og-image\.png/);
  });
});
