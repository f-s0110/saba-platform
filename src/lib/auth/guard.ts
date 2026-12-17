import 'server-only';
import { redirect } from 'next/navigation';
import { NextResponse, type NextRequest } from 'next/server';
import { getSession, type AdminSession } from '@/lib/auth/session';
import { isSameOrigin, SAFE_METHODS } from '@/lib/auth/origin';
import { ADMIN_ROUTE } from '@/lib/constants';
import type { ApiErrorBody } from '@/types';

/**
 * For Server Components / pages. Call it in EVERY admin page (layouts do not re-run on navigation,
 * so a layout-only check is not a security boundary).
 */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getSession();
  if (!session) redirect(ADMIN_ROUTE);
  return session;
}

export function apiError(status: number, error: string, fields?: Record<string, string>, headers?: HeadersInit) {
  const body: ApiErrorBody = fields ? { error, fields } : { error };
  return NextResponse.json(body, { status, headers });
}

type RouteContext<P> = { params: Promise<P> };

/**
 * Wraps an admin API handler: same-origin check for unsafe methods + valid server-side session.
 * Unauthenticated callers get a bare 401 and learn nothing about the resource.
 */
export function withAdmin<P = Record<string, never>>(
  handler: (req: NextRequest, ctx: RouteContext<P>, session: AdminSession) => Promise<Response>,
) {
  return async (req: NextRequest, ctx: RouteContext<P>): Promise<Response> => {
    if (!SAFE_METHODS.has(req.method) && !isSameOrigin(req)) {
      return apiError(403, 'Неважечко барање.');
    }
    const session = await getSession();
    if (!session) return apiError(401, 'Не сте најавени.');
    try {
      return await handler(req, ctx, session);
    } catch (err) {
      console.error('[api] unhandled error', err instanceof Error ? err.message : 'unknown');
      return apiError(500, 'Настана грешка на серверот.');
    }
  };
}

/** Reads a JSON body with a hard size cap. Returns a Response on failure. */
export async function readJsonBody(req: Request, maxBytes = 256 * 1024): Promise<unknown | Response> {
  const declared = Number(req.headers.get('content-length') ?? 0);
  if (declared > maxBytes) return apiError(413, 'Барањето е преголемо.');
  const type = req.headers.get('content-type') ?? '';
  if (!type.toLowerCase().startsWith('application/json')) return apiError(415, 'Неподдржан тип на содржина.');
  const raw = await req.text();
  if (raw.length > maxBytes) return apiError(413, 'Барањето е преголемо.');
  try {
    return JSON.parse(raw);
  } catch {
    return apiError(400, 'Невалиден JSON.');
  }
}
