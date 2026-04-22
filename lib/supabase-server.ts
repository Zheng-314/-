import { createClient } from '@supabase/supabase-js';
import type { CapsuleRow } from './supabase';

export function createServerClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export async function getCapsule(id: string): Promise<CapsuleRow | null> {
  const client = createServerClient();
  const { data, error } = await client
    .from('capsules')
    .select('*')
    .eq('id', id)
    .single();
  if (error) return null;
  return data as CapsuleRow;
}

export async function incrementViewCount(id: string) {
  const client = createServerClient();
  await client.rpc('increment_view_count', { capsule_id: id });
}
