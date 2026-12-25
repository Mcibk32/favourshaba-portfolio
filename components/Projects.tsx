'use client';
import Link from 'next/link';
import { localizePath, useLanguage } from '@/lib/i18n';
import { ArrowRight, ExternalLink, FileText, Images } from 'lucide-react';
import { projects } from '@/data/site';
import { GithubIcon } from './Icons';
import ShotView from './ShotView';
import Reveal from './Reveal';

export default function Projects() {
  const { t, language } = useLanguage();
  return (
    <section id="projects" className="section border-t border-line/60" aria-labelledby="projects-title">
      <div className="container-x">
        <h2 id="projects-title" className="h2">{t('Featured Projects')}</h2>
        <p className="lead">{t("Four products I'm designing and building. ")}{projects.every((p) => p.status !== 'Completed') ? t('All four are still in development, and none is presented as a launched product.') : t('Each one shows its current status.')} {t('Links appear only where they exist, and any interface not yet captured from the real application is labelled as a UI concept.')}</p>
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 2) * 90} className="h-full">
                <article className="card flex h-full flex-col overflow-hidden transition-colors hover:border-accent/50">
                  <Link href={localizePath(`/projects/${p.slug}/`, language)} className="group block shrink-0 overflow-hidden border-b border-line bg-[#0D1626]" aria-label={`${p.name}: ${t("Explore project")}`}>
                    <div className="transition-transform duration-500 group-hover:scale-[1.02]"><ShotView slug={p.slug} shot={p.shots[0]} /></div>
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-2xl font-semibold"><Link href={localizePath(`/projects/${p.slug}/`, language)} className="hover:text-accent">{p.name}</Link></h3>
                      <span className="chip !border-accent/40 !text-accent">{t(p.status)}</span>
                    </div>
                    <p className="mt-1 text-sm text-mist">{t(p.kind)} · {t(p.roleTitle)}</p>
                    <p className="mt-3 leading-relaxed text-mist">{t(p.description)}</p>
                    {p.technologies.length > 0 && p.techLabel !== 'Technologies used' && <p className="mt-4 text-xs font-medium uppercase tracking-wide text-mist">{t(p.techLabel)}</p>}
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label={t(p.technologies.length ? p.techLabel : 'Focus areas')}>
                      {(p.technologies.length ? p.technologies : p.focus).map((item) => <li key={item} className="chip">{t(item)}</li>)}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-6 text-sm">
                      <Link href={localizePath(`/projects/${p.slug}/`, language)} className="btn btn-primary !py-2">{t('Explore project')}<ArrowRight size={16} aria-hidden /></Link>
                      <Link href={localizePath(`/projects/${p.slug}/#gallery`, language)} className="btn btn-ghost !py-2"><Images size={16} aria-hidden />{t('View UI screenshots')}</Link>
                      {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mist hover:text-accent"><GithubIcon className="h-4 w-4" />{t('GitHub')}</a>}
                      {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mist hover:text-accent"><ExternalLink size={16} aria-hidden />{t('View live project')}</a>}
                      {p.caseStudyUrl && <a href={p.caseStudyUrl} className="inline-flex items-center gap-2 text-mist hover:text-accent"><FileText size={16} aria-hidden />{t('Case study')}</a>}
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
