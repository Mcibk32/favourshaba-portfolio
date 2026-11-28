import type { MetadataRoute } from 'next';
import { projects, site } from '@/data/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.domain}/`, changeFrequency: 'monthly', priority: 1 },
    ...projects.map((p) => ({ url: `${site.domain}/projects/${p.slug}/`, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
