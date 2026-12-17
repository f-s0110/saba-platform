# САБА – Приватно средно училиште (Next.js + Supabase)

Public school website + a protected admin panel (`/admindirektor`) for managing **News / Daily activities** and **Erasmus projects**.

Stack: Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 3 · Supabase (Postgres + Storage) · zod · sharp.

## 1. Setup

```bash
npm install
cp .env.example .env.local        # then fill in the values (see below)
```

### Supabase
1. Create a project at supabase.com.
2. **SQL Editor →** paste and run `supabase/schema.sql` (idempotent: tables, RLS policies, storage bucket `school-media`).
3. **Project Settings → API:** copy the project URL, the `anon` key and the `service_role` key into `.env.local`.

### Admin password
```bash
npm run admin:hash          # prompts (hidden) and prints ADMIN_PASSWORD_HASH=scrypt:...
```
Paste the printed line into `.env.local` / your host's environment settings. The password itself is never stored anywhere.

```bash
npm run dev                 # http://localhost:3000   (admin: /admindirektor)
npm run build && npm start  # production
npm test                    # unit tests (security-critical logic)
npm run typecheck
```

## 2. Environment variables

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | anon key – RLS limits it to *published* rows |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | bypasses RLS; used only after the admin session is verified |
| `ADMIN_USERNAME` | server only | admin login name |
| `ADMIN_PASSWORD_HASH` | server only | scrypt hash from `npm run admin:hash` |
| `NEXT_PUBLIC_SITE_URL` | public | canonical site URL (sitemap, metadata, CSRF origin allow-list) |

`.env*` files are git-ignored (only `.env.example` is tracked).

## 3. Security model

* **Auth:** username compared in constant time; password verified with **scrypt** (N=32768) against the env hash; both checks always run (no user enumeration). Failed logins are rate-limited (5 / 15 min / IP).
* **Sessions:** random 256-bit token in a cookie that is `HttpOnly`, `Secure` (prod), `SameSite=Strict`, `__Host-` prefixed, 8 h lifetime. Only the SHA-256 **hash** of the token is stored in `public.admin_sessions`; logout deletes the row (real revocation).
* **Every admin page and API route re-checks the session server-side** (`requireAdmin()` / `withAdmin()`); state-changing requests also require a same-origin `Origin` header (CSRF defence in depth).
* **Database:** RLS enabled on all tables. `anon`/`authenticated` can only `SELECT` rows with `published = true`; there are *no* write policies, and `admin_sessions` has none at all. All writes go through the server with the service-role key (`server-only` module → build error if imported by client code). `CHECK` constraints enforce data rules even if the app were bypassed.
* **Input validation:** strict zod schemas (unknown keys rejected → no mass-assignment), length/format limits, https-only URLs, storage paths must match `<scope>/<uuid>.webp`. Content is rendered as escaped plain text (no HTML/markdown injection).
* **Uploads:** ≤ 4 MB · extension + MIME allow-list (JPG/PNG/WebP, **no SVG**) · magic-byte check · decoded and **re-encoded to WebP** (max 2000 px, EXIF/GPS stripped, pixel-bomb limit) · server-generated filenames. Bucket-level size/MIME limits are set in SQL as well. Large phone photos are downscaled in the browser first.
* **Headers:** CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, Referrer/Permissions-Policy; admin pages/API are `no-store` + `noindex`.

## 4. Structure

```
src/app/(site)/…            public pages: /, /about, /news, /news/[slug], /erasmus, /erasmus/[slug]
src/app/admindirektor/…     login + panel (dashboard, news, erasmus)
src/app/api/admin/…         login, logout, news, erasmus, upload
src/components/{ui,site,admin}   shared primitives / public / admin components
src/lib/{auth,supabase,content,uploads,validation,admin}   server logic
src/data/ · src/types/      static content (typed) · central TypeScript types
supabase/schema.sql         tables + RLS + storage bucket
```

Public pages are statically generated and revalidated every 60 s; the admin API purges the cache immediately after every change.

## 5. Known limitations / notes
* The login rate limiter is in-memory (per server instance). On multi-instance/serverless hosting it only slows brute force; swap in a shared store (e.g. Upstash) for a hard global limit.
* Images uploaded in the editor but never saved are cleaned up on a best-effort basis (when the form is left); a hard browser crash can leave an unreferenced file in the bucket.
* Draft images live in a *public* bucket under unguessable UUID names (not listed anywhere, but not secret).
* The enrollment form is unchanged from the original: it shows a confirmation but does not send data anywhere yet.

* ## Deployment

Hosted on Vercel.
