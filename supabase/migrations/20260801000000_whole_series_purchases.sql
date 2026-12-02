CREATE TABLE public.whole_series_purchases (
  user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  stripe_checkout_session_id text NOT NULL UNIQUE,
  stripe_payment_intent_id text,
  amount_total integer NOT NULL,
  currency text NOT NULL,
  purchased_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.whole_series_purchases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their whole series purchase"
  ON public.whole_series_purchases
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

GRANT SELECT ON public.whole_series_purchases TO authenticated;
GRANT ALL ON public.whole_series_purchases TO service_role;
