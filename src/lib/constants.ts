/** Constants shared between server and client code. Contains NO secrets. */

export const ADMIN_ROUTE = '/admindirektor';

/** Google page with the school's reviews (opened from the rating badge in the hero). */
export const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?q=saba+uciliste+google+reviews#lrd=0x135415b819d8f39f:0xc0c35805392d6ac1,1,,,,';

/* ----- Supabase / content cache ----- */
export const STORAGE_BUCKET = 'school-media';
export const CONTENT_CACHE_TAG = 'content';
/** Public pages are re-validated at most this often (and immediately after an admin change). */
export const PUBLIC_REVALIDATE_SECONDS = 60;

/* ----- Uploads ----- */
/** 4 MB keeps requests under the 4.5 MB body limit of common serverless hosts. */
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
export const MAX_IMAGE_MB = MAX_IMAGE_BYTES / (1024 * 1024);
export const ALLOWED_IMAGE_MIME = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const ALLOWED_IMAGE_EXT = ['jpg', 'jpeg', 'png', 'webp'] as const;
export const MAX_GALLERY_IMAGES = 6;
export const UPLOAD_SCOPES = ['news', 'erasmus'] as const;
export type UploadScope = (typeof UPLOAD_SCOPES)[number];

/** Every stored image is re-encoded server-side to WebP; this is the only path shape we accept. */
const UUID_V4 = '[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}';
export const mediaPathRegex = (scope: UploadScope) => new RegExp(`^${scope}/${UUID_V4}\\.webp$`);

/* ----- Admin session ----- */
export const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours, absolute
export const LOGIN_MAX_ATTEMPTS = 5;
export const LOGIN_WINDOW_MS = 15 * 60 * 1000;