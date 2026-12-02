import { randomUUID } from 'node:crypto';
import { test as base } from '@playwright/test';
import { createClient } from '@supabase/supabase-js';

interface PurchaseAccount {
  email: string;
  password: string;
  recordWholeSeriesPurchase: () => Promise<void>;
}

export const test = base.extend<{ purchaseAccount: PurchaseAccount }>({
  purchaseAccount: async ({ baseURL }, provide, testInfo) => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    testInfo.skip(!baseURL || !url || !key, 'Requires a site URL and Supabase service credentials for an isolated purchase account');

    const supabase = createClient(url!, key!, { auth: { persistSession: false } });
    const id = randomUUID();
    const email = `e2e-purchase-${id}@example.com`;
    const password = `Test-${id}`;
    const { data: { user }, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error || !user) throw new Error(`Could not create purchase fixture: ${error?.message}`);

    try {
      await provide({
        email,
        password,
        async recordWholeSeriesPurchase() {
          const { error } = await supabase.from('whole_series_purchases').insert({
            user_id: user.id,
            stripe_checkout_session_id: `e2e-${id}`,
            amount_total: 12800,
            currency: 'usd',
          });
          if (error) throw new Error(`Could not record Whole Series fixture: ${error.message}`);
        },
      });
    } finally {
      const { error } = await supabase.auth.admin.deleteUser(user.id);
      if (error) throw new Error(`Could not remove purchase fixture: ${error.message}`);
    }
  },
});
