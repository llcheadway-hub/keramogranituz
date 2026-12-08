import type { MetadataRoute } from 'next';
import { abs } from '@/lib/site';

export const dynamic = 'force-static';

// Note: on github.io the site is in a subfolder, so search engines read robots.txt from the
// domain root, not from here. This file starts working once a custom domain is connected.
// For now submit sitemap.xml manually in Google Search Console / Yandex Webmaster.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: abs('/sitemap.xml'),
  };
}
