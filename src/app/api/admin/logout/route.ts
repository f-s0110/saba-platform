import { NextResponse, type NextRequest } from 'next/server';
import { apiError } from '@/lib/auth/guard';
import { isSameOrigin } from '@/lib/auth/origin';
import { destroySession } from '@/lib/auth/session';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return apiError(403, 'Неважечко барање.');
  await destroySession();
  return NextResponse.json({ ok: true });
}
