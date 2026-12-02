import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import MembershipClient from './MembershipClient';

export const metadata: Metadata = {
  title: 'Round Door Studio · Get the Whole Series',
  description: 'Get lifetime access to the included Story Packs with a one-time purchase.',
};

export default async function MembershipPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: purchase } = user
    ? await supabase.from('whole_series_purchases').select('user_id').eq('user_id', user.id).maybeSingle()
    : { data: null };
  return <MembershipClient isLoggedIn={!!user} ownsSeries={!!purchase} />;
}
