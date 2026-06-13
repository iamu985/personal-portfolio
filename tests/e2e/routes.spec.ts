/**
 * End-to-end tests for core routes.
 */

import { test, expect } from '@playwright/test';

test.describe('Admin route', () => {
  test('renders the auth gate (not signed in)', async ({ page }) => {
    const response = await page.goto('/admin');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('button', { name: 'Sign in with GitHub' })).toBeVisible({ timeout: 15_000 });
  });
});

test.describe('Resume route', () => {
  test('renders the resume page with sections', async ({ page }) => {
    const response = await page.goto('/resume');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible();
  });
});

test.describe('Content list routes', () => {
  test('blog index loads', async ({ page }) => {
    const response = await page.goto('/blog');
    expect(response?.status()).toBe(200);
  });

  test('projects index loads', async ({ page }) => {
    const response = await page.goto('/projects');
    expect(response?.status()).toBe(200);
  });

  test('a blog post exposes BlogPosting structured data', async ({ page }) => {
    await page.goto('/blog');
    const firstPost = page.locator('a[href^="/blog/"]').first();
    await firstPost.click();
    const scripts = page.locator('script[type="application/ld+json"]');
    const count = await scripts.count();
    let foundBlogPosting = false;
    for (let i = 0; i < count; i += 1) {
      const content = await scripts.nth(i).textContent();
      if (content?.includes('"@type":"BlogPosting"')) {
        foundBlogPosting = true;
        break;
      }
    }
    expect(foundBlogPosting).toBe(true);
  });
});
