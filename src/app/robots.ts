import type { MetadataRoute } from 'next';
import { ADMIN_ROUTE } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: [`${ADMIN_ROUTE}/`, '/api/'] }],
    ...(site ? { sitemap: `${site.replace(/\/+$/, '')}/sitemap.xml` } : {}),
  };
}
