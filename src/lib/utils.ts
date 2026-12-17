import { randomBytes } from 'node:crypto';

/** Tiny classnames helper (avoids a dependency for one function). */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

const MONTHS_LONG = ['јануари', 'февруари', 'март', 'април', 'мај', 'јуни', 'јули', 'август', 'септември', 'октомври', 'ноември', 'декември'];
const MONTHS_SHORT = ['јан', 'фев', 'мар', 'апр', 'мај', 'јун', 'јул', 'авг', 'сеп', 'окт', 'ное', 'дек'];

const skopjeParts = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Europe/Skopje' });

/**
 * Formats a date as "5 декември 2026" (or "5 дек 2026"), pinned to the Skopje timezone.
 * Month names are explicit instead of coming from ICU locale data, so the server and every
 * browser produce byte-identical text (no hydration mismatches).
 */
export function formatDate(iso: string | null | undefined, style: 'long' | 'short' = 'long'): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const parts = Object.fromEntries(skopjeParts.formatToParts(d).map((p) => [p.type, p.value]));
  const month = Number(parts.month) - 1;
  return `${parts.day} ${(style === 'long' ? MONTHS_LONG : MONTHS_SHORT)[month]} ${parts.year}`;
}

const CYRILLIC_TO_LATIN: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ѓ: 'gj', е: 'e', ж: 'z', ѕ: 'dz', з: 'z', и: 'i', ј: 'j',
  к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ќ: 'kj',
  у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'c', џ: 'dz', ш: 's',
};

/** URL-safe slug; transliterates Macedonian Cyrillic. Always returns a non-empty string. */
export function slugify(input: string, maxLength = 80): string {
  const latin = input
    .toLowerCase()
    .split('')
    .map((ch) => CYRILLIC_TO_LATIN[ch] ?? ch)
    .join('')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '');
  const slug = latin
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLength)
    .replace(/-+$/g, '');
  return slug || 'item';
}

/** Slug with a short random suffix, used when the plain slug is already taken. */
export function withRandomSuffix(slug: string): string {
  return `${slug.slice(0, 70).replace(/-+$/g, '')}-${randomBytes(2).toString('hex')}`;
}

/** First `max` characters of a text, cut on a word boundary. */
export function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max - 20))}…`;
}
