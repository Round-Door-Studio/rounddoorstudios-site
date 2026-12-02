import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import { stripe } from '@/lib/stripe'
import { getOrCreateStripeCustomer } from '@/lib/db/customers'
import { rateLimit } from '@/lib/rate-limit'

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const rl = await rateLimit(`whole-series-checkout:${ip}`, { max: 5, windowMs: 60_000 })
  if (!rl.success) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfter) } }
    )
  }

  try {
    const supabase = await createClient(request)
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: purchase, error } = await createServiceClient()
      .from('whole_series_purchases')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle()

    if (error) throw error
    if (purchase) {
      return NextResponse.json({ error: 'Whole series already owned' }, { status: 409 })
    }

    const priceId = process.env.STRIPE_PRICE_WHOLE_SERIES
    if (!priceId) throw new Error('STRIPE_PRICE_WHOLE_SERIES is not configured')

    const stripeCustomerId = await getOrCreateStripeCustomer(user.id, user.email!)

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!

    const session = await stripe.checkout.sessions.create({
      customer: stripeCustomerId,
      mode: 'payment',
      line_items: [{ price: priceId, quantity: 1 }],
      metadata: { product_type: 'whole_series', user_id: user.id },
      success_url: `${siteUrl}/account?checkout=success&type=whole_series&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/membership?checkout=canceled`,
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('[create-whole-series-checkout]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
