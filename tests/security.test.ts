import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { hashPassword, safeEqual, verifyPassword } from '@/lib/auth/password';
import { isSameOrigin } from '@/lib/auth/origin';
import { clearFailures, isRateLimited, recordFailure } from '@/lib/auth/rate-limit';
import { MAX_IMAGE_BYTES, mediaPathRegex } from '@/lib/constants';
import { sniffImageType, validateAndNormalizeImage } from '@/lib/uploads/image';
import { erasmusInputSchema } from '@/lib/validation/erasmus';
import { newsInputSchema } from '@/lib/validation/news';
import { slugify } from '@/lib/utils';

describe('password hashing', () => {
  it('verifies the right password and rejects wrong ones', async () => {
    const hash = await hashPassword('Correct-Horse-9');
    expect(hash).not.toContain('$');
    expect(await verifyPassword('Correct-Horse-9', hash)).toBe(true);
    expect(await verifyPassword('correct-horse-9', hash)).toBe(false);
    expect(await verifyPassword('', hash)).toBe(false);
  });
  it('uses a fresh salt each time', async () => {
    expect(await hashPassword('same-password-1')).not.toBe(await hashPassword('same-password-1'));
  });
  it('rejects malformed / downgraded hashes', async () => {
    expect(await verifyPassword('x', 'plaintext')).toBe(false);
    expect(await verifyPassword('x', 'scrypt:2:8:1:AAAA:BBBB')).toBe(false); // N far too low
    expect(await verifyPassword('x', 'scrypt:99999999:8:1:AAAAAAAAAAAA:BBBB')).toBe(false); // DoS-sized N
  });
  it('CLI output (scripts/hash-password.mjs) verifies with the app code', async () => {
    const out = execFileSync('node', ['scripts/hash-password.mjs', '--password', 'Cli-Generated-1'], { encoding: 'utf8' }).trim();
    const hash = out.replace('ADMIN_PASSWORD_HASH=', '');
    expect(await verifyPassword('Cli-Generated-1', hash)).toBe(true);
    expect(await verifyPassword('nope', hash)).toBe(false);
  });
  it('safeEqual compares correctly regardless of length', () => {
    expect(safeEqual('adminangela', 'adminangela')).toBe(true);
    expect(safeEqual('adminangela', 'adminangel')).toBe(false);
  });
});

describe('same-origin check', () => {
  const req = (headers: Record<string, string>) => new Request('https://saba.example/api/admin/news', { method: 'POST', headers });
  it('accepts matching origin and host', () => expect(isSameOrigin(req({ origin: 'https://saba.example', host: 'saba.example' }))).toBe(true));
  it('rejects foreign origin', () => expect(isSameOrigin(req({ origin: 'https://evil.example', host: 'saba.example' }))).toBe(false));
  it('rejects a missing Origin header', () => expect(isSameOrigin(req({ host: 'saba.example' }))).toBe(false));
  it('rejects garbage origin', () => expect(isSameOrigin(req({ origin: 'null', host: 'saba.example' }))).toBe(false));
});

describe('login rate limiter', () => {
  it('blocks after N failures and recovers after clear', () => {
    const key = 'test-ip';
    for (let i = 0; i < 5; i++) recordFailure(key, 60_000);
    expect(isRateLimited(key, 5, 60_000).limited).toBe(true);
    expect(isRateLimited(key, 5, 60_000).retryAfterSeconds).toBeGreaterThan(0);
    clearFailures(key);
    expect(isRateLimited(key, 5, 60_000).limited).toBe(false);
  });
});

describe('slugify', () => {
  it('transliterates Macedonian Cyrillic', () => expect(slugify('Ерасмус+ посета во Љубљана!')).toBe('erasmus-poseta-vo-ljubljana'));
  it('never returns empty and strips path tricks', () => {
    expect(slugify('!!!')).toBe('item');
    expect(slugify('../../etc/passwd')).toBe('etc-passwd');
  });
});

const validNews = { kind: 'news', title: 'Нова објава', content: 'Доволно долга содржина за валидација.', published: true };

describe('news validation', () => {
  it('accepts a valid payload and applies defaults', () => {
    const r = newsInputSchema.parse(validNews);
    expect(r.excerpt).toBeNull();
    expect(r.cover_image_path).toBeNull();
  });
  it('converts a date-only published_at to noon UTC', () => {
    expect(newsInputSchema.parse({ ...validNews, published_at: '2026-12-05' }).published_at).toBe('2026-12-05T12:00:00.000Z');
  });
  it('rejects mass-assignment of unknown keys (slug, id, ...)', () => {
    expect(newsInputSchema.safeParse({ ...validNews, slug: 'hacked' }).success).toBe(false);
    expect(newsInputSchema.safeParse({ ...validNews, id: crypto.randomUUID() }).success).toBe(false);
  });
  it('rejects bad kind, short title, control chars, impossible dates', () => {
    expect(newsInputSchema.safeParse({ ...validNews, kind: 'ad' }).success).toBe(false);
    expect(newsInputSchema.safeParse({ ...validNews, title: 'ab' }).success).toBe(false);
    expect(newsInputSchema.safeParse({ ...validNews, title: 'bad\u0000title' }).success).toBe(false);
    expect(newsInputSchema.safeParse({ ...validNews, published_at: '2026-02-31' }).success).toBe(false);
  });
  it('only accepts storage paths from the right scope (no traversal / external URLs)', () => {
    const ok = `news/${crypto.randomUUID()}.webp`;
    expect(newsInputSchema.safeParse({ ...validNews, cover_image_path: ok }).success).toBe(true);
    for (const bad of ['../secret.webp', `erasmus/${crypto.randomUUID()}.webp`, 'https://evil.example/x.webp', `news/${crypto.randomUUID()}.svg`]) {
      expect(newsInputSchema.safeParse({ ...validNews, cover_image_path: bad }).success).toBe(false);
    }
    expect(mediaPathRegex('news').test(ok)).toBe(true);
  });
});

const validErasmus = { title: 'Erasmus во Лисабон', description: 'Двонеделна пракса во Лисабон.', status: 'completed', country: 'Португалија', published: false };

describe('erasmus validation', () => {
  it('accepts minimal payload; empty strings become null', () => {
    const r = erasmusInputSchema.parse({ ...validErasmus, city: '', website_url: '', start_date: '', participants_count: null });
    expect(r.city).toBeNull();
    expect(r.website_url).toBeNull();
    expect(r.gallery_paths).toEqual([]);
  });
  it('allows only https URLs without credentials', () => {
    expect(erasmusInputSchema.safeParse({ ...validErasmus, website_url: 'https://erasmus-plus.ec.europa.eu' }).success).toBe(true);
    for (const bad of ['http://example.com', 'javascript:alert(1)', 'https://user:pw@example.com', 'ftp://example.com']) {
      expect(erasmusInputSchema.safeParse({ ...validErasmus, website_url: bad }).success).toBe(false);
    }
  });
  it('enforces date order and gallery limits', () => {
    expect(erasmusInputSchema.safeParse({ ...validErasmus, start_date: '2026-05-10', end_date: '2026-05-01' }).success).toBe(false);
    const paths = Array.from({ length: 7 }, () => `erasmus/${crypto.randomUUID()}.webp`);
    expect(erasmusInputSchema.safeParse({ ...validErasmus, gallery_paths: paths }).success).toBe(false);
    expect(erasmusInputSchema.safeParse({ ...validErasmus, gallery_paths: paths.slice(0, 6) }).success).toBe(true);
  });
  it('rejects negative / fractional participants', () => {
    expect(erasmusInputSchema.safeParse({ ...validErasmus, participants_count: -1 }).success).toBe(false);
    expect(erasmusInputSchema.safeParse({ ...validErasmus, participants_count: 2.5 }).success).toBe(false);
  });
});

async function png(w = 64, h = 64) {
  return sharp({ create: { width: w, height: h, channels: 3, background: '#0096C7' } }).png().toBuffer();
}
const asFile = (buf: Buffer | Uint8Array, name: string, type: string) => new File([new Uint8Array(buf)], name, { type });

describe('image upload validation', () => {
  it('sniffs real formats by magic bytes', async () => {
    expect(sniffImageType(await png())).toBe('image/png');
    expect(sniffImageType(await sharp(await png()).jpeg().toBuffer())).toBe('image/jpeg');
    expect(sniffImageType(await sharp(await png()).webp().toBuffer())).toBe('image/webp');
    expect(sniffImageType(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>'))).toBeNull();
  });

  it('accepts a valid PNG and re-encodes it to WebP', async () => {
    const r = await validateAndNormalizeImage(asFile(await png(), 'photo.PNG', 'image/png'));
    expect(r.ok).toBe(true);
    if (r.ok) expect(sniffImageType(r.webp)).toBe('image/webp');
  });

  it('downsizes huge dimensions to max 2000px', async () => {
    const r = await validateAndNormalizeImage(asFile(await png(3000, 1500), 'wide.png', 'image/png'));
    expect(r.ok).toBe(true);
    if (r.ok) expect((await sharp(r.webp).metadata()).width).toBe(2000);
  });

  it('strips EXIF/GPS metadata', async () => {
    const withExif = await sharp(await png()).jpeg().withExif({ IFD0: { Copyright: 'secret-gps-owner' } }).toBuffer();
    expect((await sharp(withExif).metadata()).exif).toBeDefined();
    const r = await validateAndNormalizeImage(asFile(withExif, 'p.jpg', 'image/jpeg'));
    expect(r.ok).toBe(true);
    if (r.ok) expect((await sharp(r.webp).metadata()).exif).toBeUndefined();
  });

  it('rejects SVG, disallowed extension, wrong MIME and ext/MIME mismatch', async () => {
    const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
    expect((await validateAndNormalizeImage(asFile(svg, 'x.svg', 'image/svg+xml'))).ok).toBe(false);
    expect((await validateAndNormalizeImage(asFile(await png(), 'x.gif', 'image/png'))).ok).toBe(false);
    expect((await validateAndNormalizeImage(asFile(await png(), 'x.png', 'application/octet-stream'))).ok).toBe(false);
    expect((await validateAndNormalizeImage(asFile(await png(), 'x.jpg', 'image/png'))).ok).toBe(false);
  });

  it('rejects content that lies about its type (script renamed to .png)', async () => {
    const r = await validateAndNormalizeImage(asFile(Buffer.from('<?php system($_GET["c"]); ?>'), 'shell.png', 'image/png'));
    expect(r).toMatchObject({ ok: false, status: 415 });
  });

  it('rejects truncated/corrupt images that pass the magic-byte check', async () => {
    const good = await png();
    const r = await validateAndNormalizeImage(asFile(good.subarray(0, 40), 'broken.png', 'image/png'));
    expect(r.ok).toBe(false);
  });

  it('rejects empty and oversized files', async () => {
    expect(await validateAndNormalizeImage(asFile(Buffer.alloc(0), 'e.png', 'image/png'))).toMatchObject({ ok: false, status: 400 });
    const big = Buffer.concat([await png(), Buffer.alloc(MAX_IMAGE_BYTES)]);
    expect(await validateAndNormalizeImage(asFile(big, 'big.png', 'image/png'))).toMatchObject({ ok: false, status: 413 });
  });
});

describe('formatDate (locale-independent, hydration-safe)', () => {
  it('formats with explicit Macedonian month names in the Skopje timezone', async () => {
    const { formatDate } = await import('@/lib/utils');
    expect(formatDate('2026-12-05T12:00:00.000Z')).toBe('5 декември 2026');
    expect(formatDate('2026-03-02', 'short')).toBe('2 мар 2026');
    expect(formatDate('2026-12-31T23:30:00Z')).toBe('1 јануари 2027'); // already next day in Skopje (UTC+1)
    expect(formatDate(null)).toBe('');
    expect(formatDate('garbage')).toBe('');
  });
});
