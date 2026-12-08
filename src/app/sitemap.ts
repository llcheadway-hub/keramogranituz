import type { MetadataRoute } from 'next';
import { abs, imageUrl, products } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: abs('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...products.map((p) => ({
      url: abs(`/tile/${p.slug}/`),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      images: [imageUrl(p)],
    })),
  ];
}
