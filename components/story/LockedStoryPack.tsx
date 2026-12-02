'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { WHOLE_SERIES_EPISODE_COUNT, WHOLE_SERIES_PRICE, WHOLE_SERIES_SLUGS } from '@/lib/whole-series';
import { FREE_STORY_SLUG } from '@/lib/stories';
import { Toast } from '@/components/Toast';
import { AuthModal } from '@/components/AuthModal';

interface LockedStoryPackProps {
  isFreeStory: boolean;
  isLoggedIn: boolean;
  storySlug: string;
  onReveal: () => void;
  vocabCount: number;
  questionCount: number;
  activityCount: number;
}

export function LockedStoryPack({
  isFreeStory,
  isLoggedIn,
  storySlug,
  onReveal,
  vocabCount,
  questionCount,
  activityCount,
}: LockedStoryPackProps) {
  const [packLoading, setPackLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const inFlight = useRef(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (searchParams.get('checkout') === 'canceled') {
      setToast('Checkout was canceled. No charge was made.');
      router.replace(`/story/${storySlug}`, { scroll: false });
    }
  }, [searchParams, router, storySlug]);

  // After the user authenticates, ?autoPurchase=1 is present in the URL.
  // Auto-trigger checkout and clean the param from the URL.
  useEffect(() => {
    if (!isLoggedIn) return;
    if (searchParams.get('autoPurchase') !== '1') return;
    router.replace(`/story/${storySlug}`, { scroll: false });
    startCheckout();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, searchParams, storySlug]);

  async function startCheckout() {
    if (inFlight.current) return;
    inFlight.current = true;
    setPackLoading(true);
    try {
      const res = await fetch('/api/stripe/create-story-pack-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storySlug }),
      });
      const data = await res.json();
      if (res.status === 429) {
        setToast('Too many requests — please wait a moment and try again.');
        setPackLoading(false);
        inFlight.current = false;
        return;
      }
      if (data.url) {
        router.push(data.url);
      } else {
        setToast("Something went wrong starting checkout — please try again.");
        setPackLoading(false);
        inFlight.current = false;
      }
    } catch {
      setToast("Something went wrong starting checkout — please try again.");
      setPackLoading(false);
      inFlight.current = false;
    }
  }

  async function handleUnlockPack() {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    await startCheckout();
  }

  return (
    <>
      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSwitchMode={setAuthMode}
          redirectTo={`/story/${storySlug}?autoPurchase=1`}
          contextTitle="Sign in to unlock this Story Pack."
          contextSubtitle="We'll save your purchase to your account so you can access it anytime."
        />
      )}

      <div>
        {toast && <Toast message={toast} onDismiss={dismissToast} />}
        <div className="pack-nav-block">
          <p className="pack-nav-eyebrow">Our Story Pack</p>

          <div className="locked-cards">
            <div className="locked-card">
              <div className="locked-card-head">
                <span className="locked-card-title">📖 Read Along</span>
                <span className="locked-badge">🔒</span>
              </div>
              <div className="locked-preview" aria-hidden="true">
                <p>从前有一只小青蛙，住在一口深深的井里。</p>
                <p>Once there was a little frog who lived at the bottom of a well.</p>
                <p>他每天看着头顶那一小片天空。</p>
                <p>Every day he gazed at the small patch of sky above him.</p>
              </div>
              <p className="locked-desc">Mandarin + English · 简 Simplified + 繁 Traditional · Pinyin + Zhuyin</p>
            </div>

            <div className="locked-card">
              <div className="locked-card-head">
                <span className="locked-card-title">🔤 New Words</span>
                <span className="locked-badge">🔒</span>
              </div>
              <div className="locked-preview" aria-hidden="true">
                <p>青蛙 · qīng wā · frog</p>
                <p>井底 · jǐng dǐ · bottom of a well</p>
                <p>天空 · tiān kōng · sky</p>
              </div>
              <p className="locked-desc">{vocabCount} words · 简 Simplified + 繁 Traditional · Pinyin + Zhuyin</p>
            </div>

            <div className="locked-card">
              <div className="locked-card-head">
                <span className="locked-card-title">💬 Curious Questions</span>
                <span className="locked-badge">🔒</span>
              </div>
              <div className="locked-preview" aria-hidden="true">
                <p>Why did the frog think his well was the whole world?</p>
                <p>Have you ever changed your mind about something big?</p>
                <p>What would you do if you discovered a bigger world outside?</p>
              </div>
              <p className="locked-desc">{questionCount} questions to spark conversation</p>
            </div>

            <div className="locked-card">
              <div className="locked-card-head">
                <span className="locked-card-title">🌏 Culture Corner</span>
                <span className="locked-badge">🔒</span>
              </div>
              <div className="locked-preview" aria-hidden="true">
                <p>Draw your own well and the sky above</p>
                <p>Explore the idiom 井底之蛙</p>
                <p>Family discussion and craft activity</p>
              </div>
              <p className="locked-desc">Printable · {activityCount} activities</p>
            </div>
          </div>
        </div>

        <div className="locked-cta">
          <div className="locked-cta-inner">
            <div className="locked-cta-text">
              <span className="locked-members-pill">🔒 Story Pack Preview</span>
              <h2 className="locked-cta-heading">Open the full Story Pack.</h2>
              <ul className="locked-cta-list">
                <li>Read along in Mandarin — Simplified, Traditional, or side-by-side</li>
                <li>Vocabulary with pinyin and zhuyin support</li>
                <li>Discussion prompts for curious conversations</li>
                <li>Printable cultural activities for the whole family</li>
              </ul>
              <p className="locked-cta-note">Every story is free to listen to. Story Packs help support the podcast and bring each story to life.</p>
            </div>

            <div className="locked-cta-actions">
              {isFreeStory ? (
                <button className="btn-submit locked-cta-btn" onClick={onReveal}>
                  Explore the Story Pack
                </button>
              ) : (
                <>
                  {WHOLE_SERIES_SLUGS.has(storySlug) && (
                    <Link href="/membership" className="btn-submit locked-cta-btn">
                      Get the Whole Series
                      <span className="locked-cta-sub">{WHOLE_SERIES_EPISODE_COUNT} Story Packs across Seasons 1 and 2 · ${WHOLE_SERIES_PRICE} one-time</span>
                    </Link>
                  )}
                  <button
                    type="button"
                    className="locked-cta-btn-secondary"
                    onClick={handleUnlockPack}
                    disabled={packLoading}
                  >
                    {packLoading ? 'Redirecting…' : 'Own This Story Pack Forever'}
                    <span className="locked-cta-sub">One-time · $8 · Lifetime access</span>
                  </button>
                  <Link href={`/story/${FREE_STORY_SLUG}`} className="locked-try-free">
                    Explore a Sample Story Pack
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
