import type { MetadataRoute } from 'next';
import { abs } from '@/lib/site';

export const dynamic = 'force-static';

// Works on Cloudflare Pages (site at the domain root). On github.io the site is in a subfolder,
// so search engines ignore this file there — submit sitemap.xml in Search Console instead.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: abs('/sitemap.xml'),
  };
}
