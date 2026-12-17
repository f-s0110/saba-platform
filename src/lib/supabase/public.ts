import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getPublicEnv } from '@/lib/env';
import { CONTENT_CACHE_TAG, PUBLIC_REVALIDATE_SECONDS } from '@/lib/constants';

let warned = false;

/**
 * Server-side client for PUBLIC reads (anon key => Row Level Security applies).
 * Responses are cached by Next.js and tagged so admin mutations can purge them instantly.
 * Returns null when Supabase is not configured so pages render an empty state instead of crashing.
 */
export function getPublicSupabase(): SupabaseClient | null {
  const env = getPublicEnv();
  if (!env) {
    if (!warned) {
      warned = true;
      console.error('[supabase] NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are not set; dynamic content is disabled.');
    }
    return null;
  }
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: {
      fetch: (input, init) =>
        fetch(input, { ...init, next: { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CONTENT_CACHE_TAG] } }),
    },
  });
}
