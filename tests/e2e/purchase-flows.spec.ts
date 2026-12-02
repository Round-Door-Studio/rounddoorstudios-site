import { expect } from '@playwright/test';
import { test } from './purchase-fixture';
import { login } from './helpers';

const GATED_SLUG = 'qu-yuan-and-dragon-boat-festival';

// ── Test 1: "Own This Story Pack Forever" opens auth modal when logged out ────
// No auth required — tests the logged-out CTA path.

test('"Own This Story Pack Forever" opens auth modal when logged out', async ({ page }) => {
  await page.goto(`/story/${GATED_SLUG}`);
  await page.waitForLoadState('networkidle');

  const btn = page.locator('button.locked-cta-btn-secondary');
  await expect(btn).toBeVisible();
  await btn.click();

  await expect(page.locator('.overlay.open')).toBeVisible();
  await expect(page.locator('.overlay.open')).toContainText('Sign in to unlock this Story Pack.');

  await page.locator('.modal-close').click();
  await expect(page.locator('.overlay.open')).not.toBeVisible();
});

// ── Test 2: "Own This Story Pack Forever" loading state ───────────────────────
// A fresh account sees the pack as locked.

test('"Own This Story Pack Forever" shows "Redirecting…" while request is pending', async ({ page, purchaseAccount }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await login(page, purchaseAccount.email, purchaseAccount.password);

  await page.goto(`/story/${GATED_SLUG}`);
  await page.waitForLoadState('networkidle');

  // Set up intercept after page load so it doesn't interfere with networkidle
  let resolveRoute!: () => void;
  await page.route('/api/stripe/create-story-pack-checkout', async (route) => {
    await new Promise<void>((res) => { resolveRoute = res; });
    await route.abort();
  });

  const btn = page.locator('button.locked-cta-btn-secondary');
  await expect(btn).toBeVisible();
  await btn.click();

  await expect(btn).toHaveText(/Redirecting…/);
  await expect(btn).toBeDisabled();

  resolveRoute();
});

// ── Test 3: ?autoPurchase=1 auto-triggers story pack checkout ─────────────────
// A fresh account ensures the story still offers individual checkout.

test('?autoPurchase=1 auto-triggers story pack checkout when logged in', async ({ page, purchaseAccount }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await login(page, purchaseAccount.email, purchaseAccount.password);

  await page.route('/api/stripe/create-story-pack-checkout', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ url: '/account' }),
    });
  });

  const checkout = page.waitForRequest(request =>
    request.url().endsWith('/api/stripe/create-story-pack-checkout') && request.method() === 'POST'
  );
  await page.goto(`/story/${GATED_SLUG}?autoPurchase=1`);
  expect((await checkout).postDataJSON()).toEqual({ storySlug: GATED_SLUG });
  await expect(page).toHaveURL('/account');
});

test('Whole Series page offers one payment for the included packs', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('nav.nav-links a[href="/membership"]')).toHaveText('Shop');
  await page.goto('/membership');
  await expect(page.getByRole('button', { name: 'Get the Whole Series' })).toBeVisible();
  await expect(page.getByText('$128', { exact: true })).toBeVisible();
  await expect(page.getByText('Save $56', { exact: false })).toBeVisible();
  await expect(page.getByText('all 24 Story Packs from Seasons 1 and 2', { exact: false })).toBeVisible();
  await expect(page.getByText('Episodes beyond this collection are sold separately.')).toBeVisible();
  await expect(page.getByRole('button', { name: /monthly|yearly/i })).toHaveCount(0);
});

test('?autoBuySeries=1 auto-triggers whole series checkout when logged in', async ({ page, purchaseAccount }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await login(page, purchaseAccount.email, purchaseAccount.password);

  await page.route('/api/stripe/create-whole-series-checkout', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ url: '/account' }),
    });
  });

  const checkout = page.waitForRequest(request =>
    request.url().endsWith('/api/stripe/create-whole-series-checkout') && request.method() === 'POST'
  );
  await page.goto('/membership?autoBuySeries=1');
  await checkout;
  await expect(page).toHaveURL('/account');
});
