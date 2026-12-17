import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { createHash, randomBytes } from 'node:crypto';
import { getAdminSupabase } from '@/lib/supabase/admin';
import { SESSION_TTL_SECONDS } from '@/lib/constants';

/**
 * Server-side sessions: the cookie carries a random 256-bit token; only its SHA-256 hash is stored
 * in `public.admin_sessions` (RLS enabled, no policies => unreachable with the anon key).
 * This makes sessions revocable (logout deletes the row) and a database leak useless for hijacking.
 */

const PROD = process.env.NODE_ENV === 'production';
/** `__Host-` prefix (prod) forces Secure + Path=/ + no Domain, blocking cookie-tossing from subdomains. */
export const SESSION_COOKIE = PROD ? '__Host-saba_admin' : 'saba_admin';

const TOKEN_REGEX = /^[A-Za-z0-9_-]{43}$/;

export interface AdminSession {
  role: 'admin';
  expiresAt: Date;
}

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

export async function createSession(userAgent: string | null): Promise<void> {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);
  const db = getAdminSupabase();

  // Opportunistic cleanup of expired sessions.
  await db.from('admin_sessions').delete().lt('expires_at', new Date().toISOString());

  const { error } = await db.from('admin_sessions').insert({
    token_hash: hashToken(token),
    role: 'admin',
    expires_at: expiresAt.toISOString(),
    user_agent: userAgent?.slice(0, 200) ?? null,
  });
  if (error) {
    console.error('[auth] failed to create session', error.code);
    throw new Error('SESSION_CREATE_FAILED');
  }

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: PROD,
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });
}

/** Resolves the current admin session (memoised per request). Returns null when absent/expired/invalid. */
export const getSession = cache(async (): Promise<AdminSession | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || !TOKEN_REGEX.test(token)) return null;

  let row: { role: string; expires_at: string } | null = null;
  try {
    const { data, error } = await getAdminSupabase()
      .from('admin_sessions')
      .select('role, expires_at')
      .eq('token_hash', hashToken(token))
      .maybeSingle();
    if (error) {
      console.error('[auth] session lookup failed', error.code);
      return null;
    }
    row = data;
  } catch (err) {
    console.error('[auth] session lookup crashed', err instanceof Error ? err.message : 'unknown');
    return null;
  }

  if (!row || row.role !== 'admin') return null;
  const expiresAt = new Date(row.expires_at);
  if (Number.isNaN(expiresAt.getTime()) || expiresAt.getTime() <= Date.now()) return null;
  return { role: 'admin', expiresAt };
});

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token && TOKEN_REGEX.test(token)) {
    try {
      await getAdminSupabase().from('admin_sessions').delete().eq('token_hash', hashToken(token));
    } catch (err) {
      console.error('[auth] failed to delete session', err instanceof Error ? err.message : 'unknown');
    }
  }
  jar.set(SESSION_COOKIE, '', { httpOnly: true, secure: PROD, sameSite: 'strict', path: '/', maxAge: 0 });
}
