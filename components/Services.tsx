'use client';
import Link from 'next/link';
import { localizePath, useLanguage } from '@/lib/i18n';
import { projects, services } from '@/data/site';
import { Icon } from './Icons';

export default function Services() {
  const { t, language } = useLanguage();
  return (
    <section id="services" className="section border-t border-line/60" aria-labelledby="services-title">
      <div className="container-x">
        <h2 id="services-title" className="h2">{t('What I Can Build for You')}</h2>
        <p className="lead">{t('From a single landing page to a full cross-platform product.')}</p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={t(s.title)} className="card group flex flex-col p-6 transition-colors hover:border-accent/50">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-raise text-accent"><Icon name={s.icon} size={22} /></span>
              <h3 className="mt-5 font-display text-xl font-semibold">{t(s.title)}</h3>
              <p className="mb-4 mt-2 leading-relaxed text-mist">{t(s.text)}</p>
              <p className="mt-auto border-t border-line pt-4 text-sm text-white/90">{t(s.benefit)}</p>
              {s.project && <Link href={localizePath(`/projects/${s.project}/`, language)} className="mt-3 text-sm text-accent hover:underline">{t('Related project: ')}{projects.find((p) => p.slug === s.project)?.name} {t('(in development)')}</Link>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
