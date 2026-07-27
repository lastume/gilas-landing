import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

/** Emitted as a static /robots.txt by `output: export`. */
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // The sign-up route is a prototype placeholder; keep it out of the index.
      { userAgent: '*', allow: '/', disallow: '/signup/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
