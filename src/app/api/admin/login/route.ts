import { NextResponse, type NextRequest } from 'next/server';
import { apiError, readJsonBody } from '@/lib/auth/guard';
import { isSameOrigin } from '@/lib/auth/origin';
import { safeEqual, verifyPassword } from '@/lib/auth/password';
import { clearFailures, clientIp, isRateLimited, recordFailure } from '@/lib/auth/rate-limit';
import { createSession } from '@/lib/auth/session';
import { LOGIN_MAX_ATTEMPTS, LOGIN_WINDOW_MS } from '@/lib/constants';
import { getAdminEnv, isAdminConfigured } from '@/lib/env';
import { loginSchema } from '@/lib/validation/auth';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return apiError(403, 'Неважечко барање.');
  if (!isAdminConfigured()) {
    console.error('[auth] admin environment variables are missing or invalid');
    return apiError(503, 'Администраторскиот пристап не е конфигуриран.');
  }

  const key = `login:${clientIp(req.headers)}`;
  const limit = isRateLimited(key, LOGIN_MAX_ATTEMPTS, LOGIN_WINDOW_MS);
  if (limit.limited) {
    return apiError(429, 'Премногу неуспешни обиди. Обидете се подоцна.', undefined, { 'Retry-After': String(limit.retryAfterSeconds) });
  }

  const body = await readJsonBody(req, 2048);
  if (body instanceof Response) return body;
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) return apiError(400, 'Невалидни податоци.');

  const env = getAdminEnv();
  // Always run BOTH checks (no early exit) so response time does not reveal which one failed.
  const userOk = safeEqual(parsed.data.username, env.ADMIN_USERNAME);
  const passOk = await verifyPassword(parsed.data.password, env.ADMIN_PASSWORD_HASH);

  if (!userOk || !passOk) {
    recordFailure(key, LOGIN_WINDOW_MS);
    return apiError(401, 'Погрешно корисничко име или лозинка.');
  }

  clearFailures(key);
  try {
    await createSession(req.headers.get('user-agent'));
  } catch {
    return apiError(500, 'Најавата не успеа. Обидете се повторно.');
  }
  return NextResponse.json({ ok: true });
}
