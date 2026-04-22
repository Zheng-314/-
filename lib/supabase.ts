import { createClient } from '@supabase/supabase-js';

export type CapsuleRow = {
  id: string;
  author_name: string;
  content: string;
  image_url: string | null;
  unlock_type: 'exam_end' | 'scores_released';
  created_at: string;
  view_count: number;
};

let _client: ReturnType<typeof createClient> | null = null;

export function getSupabaseClient() {
  if (!_client) {
    _client = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  }
  return _client;
}

// Convenience export — only safe to use in browser/client components
export const supabase = {
  get storage() { return getSupabaseClient().storage; },
};
