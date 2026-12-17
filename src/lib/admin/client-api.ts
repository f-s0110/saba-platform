import type { ApiErrorBody } from '@/types';

export interface ApiResult<T = unknown> {
  ok: boolean;
  status: number;
  data: T | null;
  error: string | null;
  fields: Record<string, string>;
}

/** Thin fetch wrapper for the admin API (same-origin; the session cookie is httpOnly and sent automatically). */
export async function adminFetch<T = unknown>(url: string, init: { method: string; json?: unknown; body?: FormData }): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, {
      method: init.method,
      credentials: 'same-origin',
      headers: init.json !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: init.json !== undefined ? JSON.stringify(init.json) : init.body,
    });
    const payload = (await res.json().catch(() => null)) as (T & Partial<ApiErrorBody>) | null;
    if (res.ok) return { ok: true, status: res.status, data: payload as T, error: null, fields: {} };
    return {
      ok: false,
      status: res.status,
      data: null,
      error: payload?.error ?? 'Настана грешка. Обидете се повторно.',
      fields: payload?.fields ?? {},
    };
  } catch {
    return { ok: false, status: 0, data: null, error: 'Нема врска со серверот.', fields: {} };
  }
}
