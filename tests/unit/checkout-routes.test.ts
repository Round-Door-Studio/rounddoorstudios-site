import { describe, it, expect, vi, beforeEach } from 'vitest'

// ── Mocks ──────────────────────────────────────────────────────────────────

// Provide a fake request scope so next/headers doesn't throw outside Next.js.
vi.mock('next/headers', () => ({
  headers: vi.fn(() =>
    Promise.resolve(new Headers({ 'x-forwarded-for': '127.0.0.1' }))
  ),
}))

// Rate-limit passes through by default; individual tests override to test 429.
import type { rateLimit as RateLimitFn } from '@/lib/rate-limit'
type RateLimitResult = Awaited<ReturnType<typeof RateLimitFn>>
const mockRateLimit = vi.hoisted(() => vi.fn(() => Promise.resolve({ success: true }) as Promise<RateLimitResult>))
vi.mock('@/lib/rate-limit', () => ({ rateLimit: mockRateLimit }))

const mockGetUser = vi.hoisted(() => vi.fn())

vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(() =>
    Promise.resolve({ auth: { getUser: mockGetUser } })
  ),
}))

const mockSeriesPurchase = vi.hoisted(() => vi.fn())
vi.mock('@/lib/supabase/service', () => ({
  createServiceClient: () => ({
    from: () => ({
      select: () => ({ eq: () => ({ maybeSingle: mockSeriesPurchase }) }),
    }),
  }),
}))

const mockGetOrCreate = vi.hoisted(() => vi.fn())

vi.mock('@/lib/db/customers', () => ({
  getOrCreateStripeCustomer: mockGetOrCreate,
}))

const mockGetStoryBySlug = vi.hoisted(() => vi.fn())

vi.mock('@/lib/stories', () => ({
  getStoryBySlug: mockGetStoryBySlug,
  FREE_STORY_SLUG: 'frog-at-the-bottom-of-the-well',
}))

const mockSessionsCreate = vi.hoisted(() => vi.fn())
const mockPortalCreate = vi.hoisted(() => vi.fn())

vi.mock('@/lib/stripe', () => ({
  stripe: {
    checkout: { sessions: { create: mockSessionsCreate } },
    billingPortal: { sessions: { create: mockPortalCreate } },
  },
}))

// ── Imports (after mocks) ──────────────────────────────────────────────────

import { POST as membershipCheckout } from '@/app/api/stripe/create-membership-checkout/route'
import { POST as wholeSeriesCheckout } from '@/app/api/stripe/create-whole-series-checkout/route'
import { POST as storyPackCheckout } from '@/app/api/stripe/create-story-pack-checkout/route'
import { POST as portalSession } from '@/app/api/stripe/create-portal-session/route'
import { NextRequest } from 'next/server'

// ── Helpers ────────────────────────────────────────────────────────────────

const USER = { id: 'user-123', email: 'test@example.com' }

function makeRequest(body: unknown, url = 'http://localhost/api/stripe/test') {
  return new NextRequest(url, {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
  })
}

const RELEASED_STORY = { slug: 'fox-borrows-tiger', released: true }

beforeEach(() => {
  vi.clearAllMocks()
  process.env.NEXT_PUBLIC_SITE_URL = 'https://rounddoorstudio.com'
  process.env.STRIPE_PRICE_WHOLE_SERIES = 'price_whole_series_test'
  mockSeriesPurchase.mockResolvedValue({ data: null, error: null })
  process.env.STRIPE_PRICE_STORY_PACK = 'price_story_pack_test'

  mockGetUser.mockResolvedValue({ data: { user: USER } })
  mockGetStoryBySlug.mockReturnValue(RELEASED_STORY)
  mockGetOrCreate.mockResolvedValue('cus_test123')
  mockSessionsCreate.mockResolvedValue({ url: 'https://checkout.stripe.com/test' })
  mockPortalCreate.mockResolvedValue({ url: 'https://billing.stripe.com/test' })
})

// ── create-membership-checkout ─────────────────────────────────────────────

describe('POST /api/stripe/create-membership-checkout', () => {
  it('rejects all new subscriptions', async () => {
    expect(membershipCheckout().status).toBe(410)
    expect(mockSessionsCreate).not.toHaveBeenCalled()
  })
})

describe('POST /api/stripe/create-whole-series-checkout', () => {
  it('requires authentication', async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: null } })
    expect((await wholeSeriesCheckout(makeRequest({}))).status).toBe(401)
  })

  it('rejects checkout when the user already owns the series', async () => {
    mockSeriesPurchase.mockResolvedValueOnce({ data: { user_id: USER.id }, error: null })
    expect((await wholeSeriesCheckout(makeRequest({}))).status).toBe(409)
    expect(mockSessionsCreate).not.toHaveBeenCalled()
  })

  it('creates a one-time checkout session for the dedicated price', async () => {
    const res = await wholeSeriesCheckout(makeRequest({}))
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ url: 'https://checkout.stripe.com/test' })
    expect(mockGetOrCreate).toHaveBeenCalledWith(USER.id, USER.email)
    expect(mockSessionsCreate).toHaveBeenCalledWith({
      customer: 'cus_test123',
      mode: 'payment',
      line_items: [{ price: 'price_whole_series_test', quantity: 1 }],
      metadata: { product_type: 'whole_series', user_id: USER.id },
      success_url: 'https://rounddoorstudio.com/account?checkout=success&type=whole_series&session_id={CHECKOUT_SESSION_ID}',
      cancel_url: 'https://rounddoorstudio.com/membership?checkout=canceled',
    })
  })

  it('returns 500 on an unexpected Stripe error', async () => {
    mockSessionsCreate.mockRejectedValueOnce(new Error('Stripe down'))
    expect((await wholeSeriesCheckout(makeRequest({}))).status).toBe(500)
  })

  it('rate limits checkout attempts', async () => {
    mockRateLimit.mockResolvedValueOnce({ success: false, retryAfter: 42 })
    const res = await wholeSeriesCheckout(makeRequest({}))
    expect(res.status).toBe(429)
    expect(res.headers.get('Retry-After')).toBe('42')
  })
})

// ── create-story-pack-checkout ─────────────────────────────────────────────

describe('POST /api/stripe/create-story-pack-checkout', () => {
  it('returns 401 when not authenticated', async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: null } })
    const res = await storyPackCheckout(makeRequest({ storySlug: 'fox-borrows-tiger' }))
    expect(res.status).toBe(401)
  })

  it('returns 400 when storySlug is missing', async () => {
    const res = await storyPackCheckout(makeRequest({}))
    expect(res.status).toBe(400)
    const json = await res.json()
    expect(json.error).toBe('Missing storySlug')
  })

  it('returns 400 when the story does not exist', async () => {
    mockGetStoryBySlug.mockReturnValueOnce(undefined)
    const res = await storyPackCheckout(makeRequest({ storySlug: 'unknown-story' }))
    expect(res.status).toBe(400)
    const json = await res.json()
    expect(json.error).toBe('Product not found')
  })

  it('returns 400 when the story is not yet released', async () => {
    mockGetStoryBySlug.mockReturnValueOnce({ slug: 'coming-soon', released: false })
    const res = await storyPackCheckout(makeRequest({ storySlug: 'coming-soon' }))
    expect(res.status).toBe(400)
    const json = await res.json()
    expect(json.error).toBe('Product not found')
  })

  it('returns 400 for the free story (nothing to buy)', async () => {
    mockGetStoryBySlug.mockReturnValueOnce({ slug: 'frog-at-the-bottom-of-the-well', released: true })
    const res = await storyPackCheckout(makeRequest({ storySlug: 'frog-at-the-bottom-of-the-well' }))
    expect(res.status).toBe(400)
    const json = await res.json()
    expect(json.error).toBe('Product not found')
  })

  it('creates one-time payment checkout session using the shared story-pack price', async () => {
    const res = await storyPackCheckout(makeRequest({ storySlug: 'fox-borrows-tiger' }))
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.url).toBe('https://checkout.stripe.com/test')
    expect(mockSessionsCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        customer: 'cus_test123',
        mode: 'payment',
        line_items: [{ price: 'price_story_pack_test', quantity: 1 }],
        metadata: {
          user_id: USER.id,
          story_slug: 'fox-borrows-tiger',
          product_type: 'story_pack',
        },
      })
    )
  })

  it('includes correct success/cancel URLs', async () => {
    await storyPackCheckout(makeRequest({ storySlug: 'fox-borrows-tiger' }))
    expect(mockSessionsCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        success_url: expect.stringContaining('/account?checkout=success'),
        cancel_url: expect.stringContaining('/story/fox-borrows-tiger'),
      })
    )
  })

  it('returns 500 on unexpected error', async () => {
    mockSessionsCreate.mockRejectedValueOnce(new Error('Stripe down'))
    const res = await storyPackCheckout(makeRequest({ storySlug: 'fox-borrows-tiger' }))
    expect(res.status).toBe(500)
  })

  it('returns 429 when rate limit is exceeded', async () => {
    mockRateLimit.mockResolvedValueOnce({ success: false, retryAfter: 30 })
    const res = await storyPackCheckout(makeRequest({ storySlug: 'fox-borrows-tiger' }))
    expect(res.status).toBe(429)
    expect(res.headers.get('Retry-After')).toBe('30')
  })
})

// ── create-portal-session ──────────────────────────────────────────────────

describe('POST /api/stripe/create-portal-session', () => {
  it('returns 401 when not authenticated', async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: null } })
    const res = await portalSession(new NextRequest('http://localhost/api/stripe/portal', { method: 'POST' }))
    expect(res.status).toBe(401)
  })

  it('creates a billing portal session', async () => {
    const res = await portalSession(new NextRequest('http://localhost/api/stripe/portal', { method: 'POST' }))
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.url).toBe('https://billing.stripe.com/test')
    expect(mockPortalCreate).toHaveBeenCalledWith({
      customer: 'cus_test123',
      return_url: 'https://rounddoorstudio.com/account',
    })
  })

  it('calls getOrCreateStripeCustomer with user id and email', async () => {
    await portalSession(new NextRequest('http://localhost/api/stripe/portal', { method: 'POST' }))
    expect(mockGetOrCreate).toHaveBeenCalledWith(USER.id, USER.email)
  })

  it('returns 500 on unexpected error', async () => {
    mockPortalCreate.mockRejectedValueOnce(new Error('Stripe down'))
    const res = await portalSession(new NextRequest('http://localhost/api/stripe/portal', { method: 'POST' }))
    expect(res.status).toBe(500)
  })

  it('returns 429 when rate limit is exceeded', async () => {
    mockRateLimit.mockResolvedValueOnce({ success: false, retryAfter: 55 })
    const res = await portalSession(new NextRequest('http://localhost/api/stripe/portal', { method: 'POST' }))
    expect(res.status).toBe(429)
    expect(res.headers.get('Retry-After')).toBe('55')
  })
})
