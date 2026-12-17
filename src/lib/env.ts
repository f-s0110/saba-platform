import 'server-only';
import { z } from 'zod';

/**
 * Server-side environment access. Nothing here is ever sent to the browser,
 * and no value has a hard-coded default for secrets.
 */

const publicSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20),
});

const adminSchema = publicSchema.extend({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20),
  ADMIN_USERNAME: z.string().min(3),
  ADMIN_PASSWORD_HASH: z.string().regex(/^scrypt:\d+:\d+:\d+:[A-Za-z0-9_-]+:[A-Za-z0-9_-]+$/, 'must be generated with `npm run admin:hash`'),
});

export type PublicEnv = z.infer<typeof publicSchema>;
export type AdminEnv = z.infer<typeof adminSchema>;

/** Returns null (instead of throwing) so public pages can degrade to an empty state. */
export function getPublicEnv(): PublicEnv | null {
  const parsed = publicSchema.safeParse(process.env);
  return parsed.success ? parsed.data : null;
}

/** Throws a descriptive error naming the invalid variables (never their values). */
export function getAdminEnv(): AdminEnv {
  const parsed = adminSchema.safeParse(process.env);
  if (!parsed.success) {
    const names = parsed.error.issues.map((i) => i.path.join('.')).join(', ');
    throw new Error(`Admin environment is not configured correctly. Check: ${names}`);
  }
  return parsed.data;
}

export function isAdminConfigured(): boolean {
  return adminSchema.safeParse(process.env).success;
}
