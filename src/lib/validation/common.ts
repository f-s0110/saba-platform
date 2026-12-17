import { z } from 'zod';
import { mediaPathRegex, type UploadScope } from '@/lib/constants';

/** Control characters except TAB / LF / CR. */
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

/** Trimmed, length-bounded, single-line-safe text. */
export const requiredText = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `Минимум ${min} карактери.`)
    .max(max, `Максимум ${max} карактери.`)
    .refine((v) => !CONTROL_CHARS.test(v), 'Содржи недозволени знаци.')
    .transform((v) => v.replace(/\r\n/g, '\n'));

/** Empty string -> null. */
export const optionalText = (max: number) =>
  z.preprocess(
    (v) => (typeof v === 'string' && v.trim() === '' ? null : v),
    z
      .string()
      .trim()
      .max(max, `Максимум ${max} карактери.`)
      .refine((v) => !CONTROL_CHARS.test(v), 'Содржи недозволени знаци.')
      .nullable(),
  );

/** Storage path produced by our upload endpoint for the given scope. */
export const mediaPath = (scope: UploadScope) =>
  z.string().regex(mediaPathRegex(scope), 'Невалидна патека на слика.');

export const uuid = z.string().uuid();

const isRealDate = (v: string) => {
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(v);
};

/** `YYYY-MM-DD` (what <input type="date"> sends), validated as a real calendar date. */
export const dateOnly = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Невалиден датум.').refine(isRealDate, 'Невалиден датум.');

/** Publication date: date-only (stored at noon UTC to avoid timezone day-shifts) or full ISO datetime. */
export const publishedAt = z
  .string()
  .refine((v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? isRealDate(v) : !Number.isNaN(Date.parse(v))), 'Невалиден датум.')
  .transform((v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? `${v}T12:00:00.000Z` : new Date(v).toISOString()));

/** Only https URLs, no embedded credentials. */
export const httpsUrl = z
  .string()
  .trim()
  .max(300, 'Максимум 300 карактери.')
  .refine((v) => {
    try {
      const u = new URL(v);
      return u.protocol === 'https:' && !u.username && !u.password && u.hostname.includes('.');
    } catch {
      return false;
    }
  }, 'Внесете валидна https:// адреса.');

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join('.') || '_';
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}
