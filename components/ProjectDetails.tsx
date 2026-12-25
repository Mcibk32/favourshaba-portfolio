'use client';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { projects, site } from '@/data/site';
import { localizePath, useLanguage } from '@/lib/i18n';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Gallery from '@/components/Gallery';
import { GithubIcon } from '@/components/Icons';

const H = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{children}</h2>;

export default function ProjectDetails({ slug }: { slug: string }) {
  const { t, language } = useLanguage();
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) return null;
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const hasReal = p.shots.some((s) => s.image);
  const allReal = p.shots.every((s) => s.image);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CreativeWork', name: p.name, description: p.description, url: `${site.domain}${localizePath(`/projects/${p.slug}/`, language)}`, creator: { '@id': `${site.domain}/#person` } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.domain}${localizePath('/', language)}` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site.domain}${localizePath('/#projects', language)}` },
        { '@type': 'ListItem', position: 3, name: p.name, item: `${site.domain}${localizePath(`/projects/${p.slug}/`, language)}` },
      ] },
    ],
  };

  return (
    <>
      <Nav prefix="/" current="#projects" />
      <main id="main" className="pb-24 pt-28">
        <div className="container-x">
          <Link href={localizePath("/#projects", language)} className="inline-flex items-center gap-2 text-sm text-mist hover:text-accent"><ArrowLeft size={16} aria-hidden />{t('All projects')}</Link>
          <header className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{p.name}</h1>
              <span className="chip !border-accent/40 !text-accent">{t(p.status)}</span>
            </div>
            <p className="mt-2 text-mist">{t(p.kind)} · <span className="text-white/90">{t(p.roleTitle)}</span></p>
            <h2 className="sr-only">{t('Project overview')}</h2>
            <p className="mt-5 text-lg leading-relaxed text-mist">{t(p.intro)}</p>
          </header>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="card p-6" aria-labelledby="problem"><h2 id="problem" className="font-display text-xl font-semibold">{t('The problem')}</h2><p className="mt-3 leading-relaxed text-mist">{t(p.problem)}</p></section>
            <section className="card p-6" aria-labelledby="vision"><h2 id="vision" className="font-display text-xl font-semibold">{t('Product vision')}</h2><p className="mt-3 leading-relaxed text-mist">{t(p.vision)}</p></section>
          </div>

          <section id="gallery" className="mt-14 scroll-mt-24" aria-labelledby="gallery-title">
            <H id="gallery-title">{t('Interface previews')}</H>
            <p className="mt-2 max-w-2xl text-sm text-mist">
              {allReal ? t('Screenshots from the project. Select an image to enlarge it.') : hasReal ? t('Each image is labelled as a real screenshot or a UI concept. Select an image to enlarge it.') : t('These are UI concepts: design explorations of the intended interface, not screenshots of working software. Select an image to enlarge it.')}
            </p>
            <div className="mt-6"><Gallery slug={p.slug} shots={p.shots} /></div>
          </section>

          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="space-y-12">
              <section aria-labelledby="objective"><H id="objective">{t('Objective')}</H><p className="mt-3 leading-relaxed text-mist">{t(p.objective)}</p></section>
              {p.workDone.length > 0 && <section aria-labelledby="done"><H id="done">{t('Development work so far')}</H>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-mist">{p.workDone.map((w) => <li key={w}>{t(w)}</li>)}</ul></section>}
              <section aria-labelledby="features"><H id="features">{t(p.featuresHeading)}</H>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="card flex gap-3 p-4 text-sm leading-relaxed text-mist"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{t(f)}</li>)}</ul>
                {p.status !== 'Completed' && <p className="mt-3 text-sm text-mist">{t('This project is in development, so features are at different stages and may change.')}</p>}
              </section>
              {p.decisions.length > 0 && <section aria-labelledby="decisions"><H id="decisions">{t(p.decisionsHeading)}</H>
                <ul className="mt-4 space-y-3">{p.decisions.map((d) => <li key={d.title} className="card p-4"><p className="font-medium">{t(d.title)}</p><p className="mt-1 text-sm leading-relaxed text-mist">{t(d.text)}</p></li>)}</ul></section>}
              {p.challenges.length > 0 && <section aria-labelledby="challenges"><H id="challenges">{t('Challenges and approach')}</H>
                <ul className="mt-4 space-y-3">{p.challenges.map((c) => <li key={c.title} className="card p-4"><p className="font-medium">{t(c.title)}</p><p className="mt-1 text-sm leading-relaxed text-mist">{t(c.text)}</p></li>)}</ul></section>}
              <section aria-labelledby="walk"><H id="walk">{t('Interface walkthrough')}</H>
                <ol className="mt-4 space-y-4">{p.shots.map((s, n) => (
                  <li key={s.id} className="card flex gap-4 p-4"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent/15 text-sm font-semibold text-accent">{n + 1}</span><div><p className="font-medium">{t(s.title)}</p><p className="mt-1 text-sm leading-relaxed text-mist">{t(s.explains)}</p></div></li>
                ))}</ol>
              </section>
            </div>
            <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
              <section className="card p-5" aria-labelledby="status"><h2 id="status" className="font-display text-lg font-semibold">{t('Current status')}</h2><p className="mt-2 text-sm leading-relaxed text-mist"><span className="font-medium text-accent">{t(p.status)}.</span> {t(p.statusNote)}</p></section>
              <section className="card p-5" aria-labelledby="role"><h2 id="role" className="font-display text-lg font-semibold">{t('My role')}</h2><p className="mt-1 text-sm font-medium text-white/90">{t(p.roleTitle)}</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-mist">{p.role.map((r) => <li key={r}>{t(r)}</li>)}</ul></section>
              <section className="card p-5" aria-labelledby="tech"><h2 id="tech" className="font-display text-lg font-semibold">{t(p.technologies.length ? p.techLabel : 'Focus areas')}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">{(p.technologies.length ? p.technologies : p.focus).map((item) => <li key={item} className="chip">{t(item)}</li>)}</ul>
                {p.technologies.length > 0 && p.techLabel !== 'Technologies used' && <p className="mt-3 text-xs text-mist">{t('These describe the intended direction, not a finished system.')}</p>}</section>
              <section className="card p-5" aria-labelledby="links"><h2 id="links" className="font-display text-lg font-semibold">{t('Links')}</h2>
                {p.github || p.liveUrl || p.caseStudyUrl ? (
                  <div className="mt-3 flex flex-col gap-2 text-sm">
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mist hover:text-accent"><ExternalLink size={16} aria-hidden />{t('View live project')}</a>}
                    {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mist hover:text-accent"><GithubIcon className="h-4 w-4" />{t('GitHub repository')}</a>}
                    {p.caseStudyUrl && <a href={p.caseStudyUrl} className="inline-flex items-center gap-2 text-mist hover:text-accent"><FileText size={16} aria-hidden />{t('Case study')}</a>}
                  </div>
                ) : <p className="mt-2 text-sm text-mist">{t('No public links yet. They will appear here when available.')}</p>}
              </section>
            </aside>
          </div>

          <section className="card mt-16 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center" aria-label={t("Why Work With Me")}>
            <p className="max-w-xl text-lg">{t("Need a similar product designed and built? I'd be glad to talk it through.")}</p>
            <Link href={localizePath("/#contact", language)} className="btn btn-primary">{t('Start a project')}<ArrowRight size={16} aria-hidden /></Link>
          </section>

          <nav aria-label={t("Other projects")} className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            <Link href={localizePath(`/projects/${prev.slug}/`, language)} className="card flex items-center gap-3 p-4 transition-colors hover:border-accent/50"><ArrowLeft size={18} className="text-accent" aria-hidden /><span><span className="block text-xs text-mist">{t('Previous project')}</span><span className="font-display font-semibold">{prev.name}</span></span></Link>
            <Link href={localizePath(`/projects/${next.slug}/`, language)} className="card flex items-center justify-end gap-3 p-4 text-right transition-colors hover:border-accent/50"><span><span className="block text-xs text-mist">{t('Next project')}</span><span className="font-display font-semibold">{next.name}</span></span><ArrowRight size={18} className="text-accent" aria-hidden /></Link>
          </nav>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Footer prefix="/" />
    </>
  );
}