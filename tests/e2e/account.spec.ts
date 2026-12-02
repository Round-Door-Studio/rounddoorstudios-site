import { expect } from '@playwright/test';
import { test } from './purchase-fixture';
import { login } from './helpers';

// ── Subscriber account tests (TEST_USER_EMAIL) ────────────────────────────────
// Tests that require an active or canceling subscription.

test.describe('Account page — subscriber', () => {
  test.beforeEach(async ({ page }) => {
    test.skip(
      !process.env.TEST_USER_EMAIL,
      'Requires TEST_USER_EMAIL / TEST_USER_PASSWORD in .env.local'
    );
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await login(page, process.env.TEST_USER_EMAIL!, process.env.TEST_USER_PASSWORD!);
  });

  test('account page renders greeting and email', async ({ page }) => {
    await page.goto('/account');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('.acct-head h1')).toBeVisible();
    await expect(page.locator('.acct-email')).toContainText(process.env.TEST_USER_EMAIL!);
    await expect(page.locator('.acct-section-title').first()).toBeVisible();
  });

  test('"Manage Membership" button shows "Opening portal…" while request is pending', async ({ page }) => {
    await page.goto('/account');
    await page.waitForLoadState('networkidle');

    const manageBtn = page.locator('button.btn.btn-ghost', { hasText: 'Manage Membership' });
    await expect(manageBtn).toBeVisible();

    // Set up intercept after page load so it doesn't interfere with initial requests
    let resolveRoute!: () => void;
    await page.route('/api/stripe/create-portal-session', async (route) => {
      await new Promise<void>((res) => { resolveRoute = res; });
      await route.abort();
    });

    await manageBtn.click();

    // Locator with hasText filter no longer matches after text changes —
    // use a new locator scoped to the updated text
    const loadingBtn = page.locator('button.btn.btn-ghost', { hasText: 'Opening portal…' });
    await expect(loadingBtn).toBeVisible();
    await expect(loadingBtn).toBeDisabled();

    resolveRoute();
  });

  test('logout from /account navigates to home page', async ({ page }) => {
    await page.goto('/account');
    await page.waitForLoadState('networkidle');

    // Use the bottom logout button (server action form in AccountClient)
    const logoutBtn = page.locator('.acct-logout button[type="submit"]');
    await expect(logoutBtn).toBeVisible();
    await logoutBtn.click();

    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL('/');
    await expect(page.locator('.nav-welcome')).not.toBeVisible();
  });
});

test('account shows the empty state and a Whole Series offer before purchase', async ({ page, purchaseAccount }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await login(page, purchaseAccount.email, purchaseAccount.password);
  await page.goto('/account');

  await expect(page.locator('.pack-empty-copy')).toContainText('No individual Story Packs');
  await expect(page.getByRole('link', { name: 'Get the Whole Series' })).toHaveAttribute('href', '/membership');
});

test('account shows the paid packs and confirms a Whole Series checkout', async ({ page, purchaseAccount }) => {
  await purchaseAccount.recordWholeSeriesPurchase();
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await login(page, purchaseAccount.email, purchaseAccount.password);
  await page.goto('/account?checkout=success&type=whole_series', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('.toast')).toContainText('The Whole Series is now in your Story Packs.');
  await expect(page).toHaveURL('/account');
  await expect(page.getByText('Whole Series Owned', { exact: true })).toBeVisible();
  await expect(page.locator('.pack-row-title-link[href="/story/nuwa-creates-people"]')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Get the Whole Series' })).toHaveCount(0);

  await page.goto('/membership');
  await expect(page.getByRole('link', { name: 'View Your Story Packs' })).toHaveAttribute('href', '/account');
  await expect(page.getByRole('button', { name: 'Get the Whole Series' })).toHaveCount(0);
});

// ── Purchaser account tests (TEST_USER_PURCHASER_EMAIL) ───────────────────────
// Tests that require an account with at least one individually purchased story pack
// and no subscription (so packs show with "Yours to keep" badge, not via membership).

test.describe('Account page — individual purchaser', () => {
  test.beforeEach(async ({ page }) => {
    test.skip(
      !process.env.TEST_USER_PURCHASER_EMAIL,
      'Requires TEST_USER_PURCHASER_EMAIL / TEST_USER_PURCHASER_PASSWORD in .env.local (account with story pack purchase, no subscription)'
    );
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await login(page, process.env.TEST_USER_PURCHASER_EMAIL!, process.env.TEST_USER_PURCHASER_PASSWORD!);
  });

  test('purchased story pack shows "Yours to keep" badge', async ({ page }) => {
    await page.goto('/account');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('.pack-list')).toBeVisible();
    await expect(page.locator('.pack-yours-badge').first()).toBeVisible();
    await expect(page.locator('.pack-yours-badge').first()).toContainText('Yours to keep');
  });
});
