import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { imageUrl, languageAlternates, localeUrl, products } from '@/lib/site';

export const dynamic = 'force-static';

/** Every page in every language; each entry lists its translations (hreflang) */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, images?: string[]) =>
    routing.locales.map((locale) => ({
      url: localeUrl(locale, path),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority,
      alternates: { languages: languageAlternates(path) },
      ...(images && { images }),
    }));

  return [page('/', 1), ...products.flatMap((p) => page(`/tile/${p.slug}/`, 0.8, [imageUrl(p)]))].flat();
}
