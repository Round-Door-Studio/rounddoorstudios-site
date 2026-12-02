'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { STORY_PACK_PRICE, WHOLE_SERIES_EPISODE_COUNT, WHOLE_SERIES_PRICE, WHOLE_SERIES_SLUGS } from '@/lib/whole-series';
import { Toast } from '@/components/Toast';
import { AuthModal } from '@/components/AuthModal';

interface Props {
  isLoggedIn: boolean;
  ownsSeries: boolean;
}

export default function MembershipClient({ isLoggedIn, ownsSeries }: Props) {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const inFlight = useRef(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const dismissToast = useCallback(() => setToast(null), []);

  // Show a toast and clean the URL when returning from a canceled checkout.
  useEffect(() => {
    if (searchParams.get('checkout') === 'canceled') {
      setToast('Checkout was canceled. No charge was made.');
      router.replace('/membership', { scroll: false });
    }
  }, [searchParams, router]);

  // Resume the selected purchase after authentication.
  useEffect(() => {
    if (!isLoggedIn || searchParams.get('autoBuySeries') !== '1') return;
    router.replace('/membership', { scroll: false });
    if (!ownsSeries) startSeriesCheckout();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, ownsSeries, searchParams, router]);

  const savings = WHOLE_SERIES_SLUGS.size * STORY_PACK_PRICE - WHOLE_SERIES_PRICE;

  async function startSeriesCheckout() {
    if (inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    try {
      const res = await fetch('/api/stripe/create-whole-series-checkout', {
        method: 'POST',
      });
      const data = await res.json();
      if (res.status === 429) {
        setToast('Too many requests — please wait a moment and try again.');
        setLoading(false);
        inFlight.current = false;
        return;
      }
      if (res.status === 401) {
        // Fallback: shouldn't normally happen since we check isLoggedIn first
        setShowAuthModal(true);
        setLoading(false);
        inFlight.current = false;
        return;
      }
      if (res.status === 409) {
        router.push('/account');
        return;
      }
      if (data.url) {
        router.push(data.url);
      } else {
        setToast("Something went wrong starting checkout — please try again.");
        setLoading(false);
        inFlight.current = false;
      }
    } catch {
      setToast("Something went wrong starting checkout — please try again.");
      setLoading(false);
      inFlight.current = false;
    }
  }

  async function handleBuy() {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    await startSeriesCheckout();
  }

  return (
    <>
      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSwitchMode={setAuthMode}
          redirectTo="/membership?autoBuySeries=1"
          contextTitle="Sign in to get the whole series."
          contextSubtitle="Your purchase is linked to your account so you can access Story Packs across all your devices."
        />
      )}

      {toast && <Toast message={toast} onDismiss={dismissToast} />}

      <section
        style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center', padding: '60px 24px 28px' }}
      >
        <p className="eyebrow" style={{ marginBottom: 12 }}>The stories stay free · 故事永远免费</p>
        <h1 className="display" style={{ fontSize: 'clamp(32px, 5vw, 52px)', marginBottom: 14 }}>
          Get the Whole Series.
        </h1>
        <p style={{ fontSize: 'clamp(15px, 2.1vw, 18px)', lineHeight: 1.65, color: 'var(--ink-soft)' }}>
          Every story is free on Spotify, YouTube, and Apple Podcasts — forever.
          Story Packs help families keep the story going with read-along storybooks,
          vocabulary, curious questions, and cultural activities.
        </p>
      </section>

      <section
        style={{
          maxWidth: 880, margin: '0 auto', padding: '8px 24px 16px',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18,
        }}
        className="prices-grid"
      >
        {/* Free card */}
        <div className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column' }}>
          <p className="eyebrow" style={{ marginBottom: 6 }}>Free</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, margin: '8px 0 12px' }}>
            <span style={{ fontFamily: 'var(--display)', fontSize: 46 }}>$0</span>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 14 }}>Forever free. No card needed.</p>
          <ul style={{ paddingLeft: 18, lineHeight: 1.8, fontSize: 14, color: 'var(--ink-soft)', marginBottom: 20, flex: 1 }}>
            <li>All podcast episodes on Spotify, YouTube &amp; Apple</li>
            <li>New stories every week</li>
            <li>English &amp; Mandarin versions of every episode</li>
          </ul>
          <a
            href="/signup"
            className="btn btn-ghost"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Create a free account
          </a>
        </div>

        {/* Whole Series card */}
        <div
          className="card"
          style={{
            padding: 28, position: 'relative',
            border: '1px solid var(--accent)',
            boxShadow: '0 14px 40px var(--shadow)',
            display: 'flex', flexDirection: 'column',
          }}
        >
          <p className="eyebrow" style={{ marginBottom: 16 }}>Whole Series</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, margin: '0 0 4px' }}>
            <span style={{ fontFamily: 'var(--display)', fontSize: 46 }}>${WHOLE_SERIES_PRICE}</span>
            <span style={{ color: 'var(--muted)', fontSize: 14 }}>one-time</span>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 14 }}>
            Save ${savings} compared with buying the included packs individually.
          </p>

          <ul style={{ paddingLeft: 18, lineHeight: 1.8, fontSize: 14, color: 'var(--ink-soft)', marginBottom: 20, flex: 1 }}>
            <li>Everything in Free</li>
            <li>Read-along storybooks with pinyin &amp; zhuyin</li>
            <li>Vocabulary cards with example sentences</li>
            <li>Curious questions for family discussion</li>
            <li>Cultural activities &amp; crafts</li>
            <li>Lifetime access to all {WHOLE_SERIES_EPISODE_COUNT} Story Packs from Seasons 1 and 2, including the free sample. Packs unlock as their episodes are released.</li>
            <li>Episodes beyond this collection are sold separately.</li>
          </ul>

          {ownsSeries ? (
            <a href="/account" className="btn btn-primary" style={{ justifyContent: 'center' }}>
              View Your Story Packs
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={handleBuy}
              disabled={loading}
            >
              {loading ? 'Redirecting…' : 'Get the Whole Series'}
            </button>
          )}
        </div>
      </section>

      <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 12, margin: '14px 0 4px' }}>
        🔒 Payments are processed securely by Stripe.
      </p>
      <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 12, margin: '0 0 48px' }}>
        By making a purchase, you agree to our{' '}
        <a href="/terms" style={{ color: 'var(--muted)', textDecoration: 'underline' }}>Terms</a>,{' '}
        <a href="/privacy" style={{ color: 'var(--muted)', textDecoration: 'underline' }}>Privacy Policy</a>, and{' '}
        <a href="/terms#refund-policy" style={{ color: 'var(--muted)', textDecoration: 'underline' }}>Refund Policy</a>.
      </p>

      <style>{`
        @media (max-width: 640px) { .prices-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
