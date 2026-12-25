import type { Metadata } from 'next';
import { projects, site } from '@/data/site';
import ProjectDetails from '@/components/ProjectDetails';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.name} case study: ${p.kind} | ${site.name}`;
  return {
    title, description: p.description,
    alternates: { canonical: `/projects/${p.slug}/`, languages: { en: `/projects/${p.slug}/`, tr: `/tr/projects/${p.slug}/` } },
    openGraph: { type: 'article', url: `${site.domain}/projects/${p.slug}/`, siteName: site.name, title, description: p.description, images: [{ url: '/og.png', width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description: p.description, images: ['/og.png'] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectDetails slug={slug} />;
}
