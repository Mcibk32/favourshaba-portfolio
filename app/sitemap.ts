import type { MetadataRoute } from 'next';
import { projects, site } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.domain}/`,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages: { en: `${site.domain}/`, tr: `${site.domain}/tr/` } },
    },
    {
      url: `${site.domain}/tr/`,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages: { en: `${site.domain}/`, tr: `${site.domain}/tr/` } },
    },
    ...projects.flatMap((p) => [
      {
        url: `${site.domain}/projects/${p.slug}/`,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        alternates: { languages: { en: `${site.domain}/projects/${p.slug}/`, tr: `${site.domain}/tr/projects/${p.slug}/` } },
      },
      {
        url: `${site.domain}/tr/projects/${p.slug}/`,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        alternates: { languages: { en: `${site.domain}/projects/${p.slug}/`, tr: `${site.domain}/tr/projects/${p.slug}/` } },
      },
    ]),
  ];
}
