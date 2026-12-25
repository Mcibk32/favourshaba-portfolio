import type { Metadata } from 'next';
import { projects, site } from '@/data/site';
import ProjectDetails from '@/components/ProjectDetails';

const descriptions: Record<string, string> = {
  checkscrow: 'Nijerya’daki alıcı ve satıcılar arasında daha güvenli işlemleri desteklemek için geliştirilen emanet ödeme ve pazaryeri platformu.',
  jukwaa: 'İnsanları bir araya getirmeye ve Afrika merkezli kültür, teknoloji ve topluluğu desteklemeye odaklanan sosyal platform projesi.',
  'aurelia-global': 'Uluslararası seyahat, eğitim, vize danışmanlığı ve turizm işletmesinin dijital varlığı ve marka yönü.',
  'voicepilot-ai': 'Doğal ses etkileşimi ve akıllı iletişim iş akışlarını araştıran, geliştirme aşamasındaki yapay zekâ masaüstü asistanı.',
};

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const description = descriptions[p.slug] ?? p.description;
  const title = `${p.name}: Proje İncelemesi | ${site.name}`;
  const en = `/projects/${p.slug}/`;
  const tr = `/tr/projects/${p.slug}/`;
  return {
    title, description,
    alternates: { canonical: tr, languages: { en, tr } },
    openGraph: { type: 'article', url: `${site.domain}${tr}`, siteName: site.name, title, description, locale: 'tr_TR', images: [{ url: '/og.png', width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
  };
}

export default async function TurkishProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectDetails slug={slug} />;
}
