import { test, expect } from '@playwright/test';

// Booking is an external link to the Proton Calendar booking page, never an embed.
// "Book a Call" links directly to it everywhere, opening in a new tab.
test.describe('Booking — external Proton Calendar link', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Book a Call nav link is visible', async ({ page }) => {
    const link = page.locator('.site-nav').getByRole('link', { name: /Book a Call/i });
    await expect(link).toBeVisible();
  });

  test('Book a Call nav link href points to external Proton booking URL', async ({ page }) => {
    const link = page.locator('.site-nav').getByRole('link', { name: /Book a Call/i });
    await expect(link).toHaveAttribute(
      'href',
      'https://calendar.proton.me/bookings#aNZjjs2md7QkO_9KkckJeSl3bg5cn9coDj6K7g_GOFY=',
    );
  });

  test('Book a Call nav link opens in a new tab', async ({ page }) => {
    const link = page.locator('.site-nav').getByRole('link', { name: /Book a Call/i });
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('hero primary CTA is Book a Call linking to Proton booking page', async ({ page }) => {
    const cta = page.locator('.hero').getByRole('link', { name: 'Book a Call' });
    await expect(cta).toHaveAttribute(
      'href',
      'https://calendar.proton.me/bookings#aNZjjs2md7QkO_9KkckJeSl3bg5cn9coDj6K7g_GOFY=',
    );
  });

  test('no #booking section present on the page', async ({ page }) => {
    await expect(page.locator('#booking')).toHaveCount(0);
  });
});
