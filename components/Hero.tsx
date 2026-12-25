'use client';
import { ArrowDown } from 'lucide-react';
import { localizePath, useLanguage } from '@/lib/i18n';
import Link from 'next/link';
import { projects, site } from '@/data/site';
import { GithubIcon, LinkedinIcon } from './Icons';
import Portrait from './Portrait';

export default function Hero() {
  const { t, language } = useLanguage();
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28 sm:pt-36" aria-labelledby="hero-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          {site.showAvailability && (
            <p className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-sm text-mist">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent" /></span>
              {t(site.availabilityText)}
            </p>
          )}
          <h1 id="hero-title" className="rise font-display text-[2.5rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[3.9rem]" style={{ animationDelay: '.05s' }}>
            {t('Building Digital Products. Engineering Solutions. Creating Impact.')}
          </h1>
          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-mist" style={{ animationDelay: '.15s' }}>
            {t("I'm Favour Shaba, a software developer and technology entrepreneur based in Istanbul. I build digital experiences, software products and technology solutions, from the idea and the interface to the API and database behind it.")}
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: '.25s' }}>
            <a href="#projects" className="btn btn-primary">{t('View My Projects')} <ArrowDown size={16} aria-hidden /></a>
            <a href="#contact" className="btn btn-ghost">{t("Let's Work Together")}</a>
          </div>
          <div className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-mist" style={{ animationDelay: '.3s' }}>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><GithubIcon className="h-4 w-4" />GitHub<span className="sr-only"> {t("(opens in a new tab)")}</span></a>
            {site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><LinkedinIcon className="h-4 w-4" />LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>}
          </div>
          <p className="rise mt-10 text-xs font-medium uppercase tracking-wider text-mist" style={{ animationDelay: '.34s' }}>{t('Currently building')}</p>
          <ul className="rise mt-2 flex flex-wrap gap-2" style={{ animationDelay: '.36s' }} aria-label={t("Currently building")}>
            {projects.map((p) => <li key={p.slug}><Link href={localizePath(`/projects/${p.slug}/`, language)} className="chip !text-white/90 transition-colors hover:!border-accent/60 hover:!text-accent">{p.name}</Link></li>)}
          </ul>
        </div>
        <div className="order-1 lg:order-2"><Portrait /></div>
      </div>
    </section>
  );
}
