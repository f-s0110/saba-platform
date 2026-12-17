// @ts-check

const isProd = process.env.NODE_ENV === 'production';

/** Parsed Supabase project URL (used for next/image + CSP). Hosted projects are https; the local CLI is http. */
function supabaseUrl() {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '');
  } catch {
    return null;
  }
}
const SUPABASE = supabaseUrl();
const SUPABASE_ORIGIN = SUPABASE ? SUPABASE.origin : null;

const remoteImagePatterns = [
  { protocol: 'https', hostname: 'saba.edu.mk' },
  { protocol: 'https', hostname: 'images.unsplash.com' },
  ...(SUPABASE
    ? [{ protocol: SUPABASE.protocol.replace(':', ''), hostname: SUPABASE.hostname, port: SUPABASE.port, pathname: '/storage/v1/object/public/**' }]
    : []),
];
const remoteImageOrigins = ['https://saba.edu.mk', 'https://images.unsplash.com', ...(SUPABASE_ORIGIN ? [SUPABASE_ORIGIN] : [])];

const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js injects inline bootstrap scripts; 'unsafe-eval' is only needed by React dev tooling.
  `script-src 'self' 'unsafe-inline'${isProd ? '' : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${remoteImageOrigins.join(' ')}`,
  "font-src 'self' data:",
  `connect-src 'self'${SUPABASE_ORIGIN ? ` ${SUPABASE_ORIGIN}` : ''}${isProd ? '' : ' ws: http://localhost:*'}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isProd ? ['upgrade-insecure-requests'] : []),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ...(isProd ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }] : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: remoteImagePatterns,
    // Lets `next dev` optimise images from a local Supabase (127.0.0.1). Never enabled in production.
    ...(isProd ? {} : { dangerouslyAllowLocalIP: true }),
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        // Admin UI + admin API: never cached, never indexed.
        source: '/admindirektor/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store, max-age=0' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
        ],
      },
      {
        source: '/api/admin/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store, max-age=0' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
    ];
  },
};

export default nextConfig;
