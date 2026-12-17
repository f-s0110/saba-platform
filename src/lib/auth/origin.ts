/**
 * CSRF defence in depth (on top of SameSite=Strict cookies): state-changing requests must
 * come from our own origin. Browsers always send `Origin` on fetch() POST/PUT/PATCH/DELETE.
 */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return false;
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (host && originHost === host) return true;
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if (site) {
    try {
      return new URL(site).host === originHost;
    } catch {
      return false;
    }
  }
  return false;
}

export const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
