'use client';
import { useLanguage } from '@/lib/i18n';
const items = [
  { h: 'What I build', t: 'Web applications, platforms and business websites: an escrow marketplace, a social network, a consultancy site and an AI voice assistant are the products I am working on now.' },
  { h: 'How I build it', t: 'React and Next.js front ends, Node.js and Express APIs, PostgreSQL databases, with authentication, payments and admin tooling treated as part of the product, not afterthoughts.' },
  { h: 'Problems I enjoy', t: 'Trust between strangers online, communities that need a home, and everyday business workflows that still run on chat messages and spreadsheets.' },
];

export default function Overview() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="overview-title" className="border-t border-line/60 py-16">
      <div className="container-x">
        <h2 id="overview-title" className="font-display text-xl font-semibold text-white/90">{t('Professional overview')}</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {items.map((i) => (
            <div key={t(i.h)} className="border-t border-accent/40 pt-5">
              <h3 className="font-display text-lg font-semibold">{t(i.h)}</h3>
              <p className="mt-2 leading-relaxed text-mist">{t(i.t)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
