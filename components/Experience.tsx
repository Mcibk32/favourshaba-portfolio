'use client';
import Link from 'next/link';
import { localizePath, useLanguage } from '@/lib/i18n';
import { ExternalLink } from 'lucide-react';
import { experience, journey, projects } from '@/data/site';

export default function Experience() {
  const { t, language } = useLanguage();
  const showPlaceholder = experience.length === 0 && process.env.NODE_ENV !== 'production';
  return (
    <section id="experience" className="section border-t border-line/60" aria-labelledby="experience-title">
      <div className="container-x">
        <h2 id="experience-title" className="h2">{t('Experience and Professional Journey')}</h2>
        <p className="lead">{t('The work I can point to: products I lead and code that is public on GitHub.')}</p>

        {experience.length > 0 && (
          <ul className="mt-10 space-y-4">
            {experience.map((r) => (
              <li key={r.title + r.organisation} className="card p-6">
                <p className="text-sm text-mist">{r.period}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{r.title} · {r.organisation}</h3>
                <p className="mt-2 text-mist">{r.summary}</p>
              </li>
            ))}
          </ul>
        )}
        {showPlaceholder && (
          <p className="mt-10 rounded-xl border border-dashed border-accent/50 p-4 text-sm text-accent">
            Developer note (hidden in production): formal roles, education and certifications go in <code>experience</code> in <code>data/site.ts</code>. Nothing has been invented here.
          </p>
        )}

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl font-semibold">{t('Product leadership')}</h3>
            <ul className="mt-6 space-y-3">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={localizePath(`/projects/${p.slug}/`, language)} className="card flex items-center justify-between gap-4 p-4 transition-colors hover:border-accent/50">
                    <span><span className="block font-medium">{p.name}</span><span className="text-sm text-mist">{t(p.roleTitle)}</span></span>
                    <span className="chip !border-accent/40 !text-accent">{t(p.status)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold">{t('Public build log')}</h3>
            <ol className="mt-6 space-y-6 border-l border-line pl-6">
              {journey.map((j) => (
                <li key={j.title} className="relative">
                  <span className="absolute -left-[1.9rem] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                  <p className="text-sm text-mist">{t(j.date)}</p>
                  <h4 className="mt-0.5 font-medium">{t(j.title)}</h4>
                  <p className="mt-1 text-mist">{t(j.text)}</p>
                  <a href={j.href} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-accent hover:underline">{t('View on GitHub')} <ExternalLink size={13} aria-hidden /><span className="sr-only"> {t('(opens in a new tab)')}</span></a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
