import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getAdminEnv } from '@/lib/env';

/**
 * Service-role client: BYPASSES Row Level Security. `server-only` guarantees a build error if this
 * module is ever imported from a Client Component. Only call it after verifying the admin session.
 * Never cached, so admin screens always show fresh data.
 */
export function getAdminSupabase(): SupabaseClient {
  const env = getAdminEnv();
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) },
  });
}
