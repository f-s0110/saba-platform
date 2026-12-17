import 'server-only';

/**
 * Small in-memory sliding-window limiter used for login attempts.
 * NOTE: state is per server instance. On multi-instance/serverless deployments it only slows
 * brute-force down; scrypt's cost and the strong password do the heavy lifting. For a hard global
 * limit, swap this for a shared store (e.g. Upstash Redis) behind the same interface.
 */

interface Bucket {
  failures: number[];
}

const globalStore = globalThis as unknown as { __loginBuckets?: Map<string, Bucket> };
const buckets = (globalStore.__loginBuckets ??= new Map<string, Bucket>());

function prune(bucket: Bucket, windowMs: number, now: number) {
  bucket.failures = bucket.failures.filter((t) => now - t < windowMs);
}

export function isRateLimited(key: string, max: number, windowMs: number): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket) return { limited: false, retryAfterSeconds: 0 };
  prune(bucket, windowMs, now);
  if (bucket.failures.length === 0) {
    buckets.delete(key);
    return { limited: false, retryAfterSeconds: 0 };
  }
  if (bucket.failures.length >= max) {
    const oldest = bucket.failures[0]!;
    return { limited: true, retryAfterSeconds: Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000)) };
  }
  return { limited: false, retryAfterSeconds: 0 };
}

export function recordFailure(key: string, windowMs: number): void {
  const now = Date.now();
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) {
      prune(b, windowMs, now);
      if (b.failures.length === 0) buckets.delete(k);
    }
  }
  const bucket = buckets.get(key) ?? { failures: [] };
  prune(bucket, windowMs, now);
  bucket.failures.push(now);
  buckets.set(key, bucket);
}

export function clearFailures(key: string): void {
  buckets.delete(key);
}

/** Best-effort client IP (only trustworthy behind a proxy that overwrites these headers). */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || headers.get('x-real-ip') || 'unknown';
}
