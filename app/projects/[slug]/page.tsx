import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { projects, site } from '@/data/site';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Gallery from '@/components/Gallery';
import { GithubIcon } from '@/components/Icons';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.name} case study: ${p.kind} | ${site.name}`;
  return {
    title, description: p.description,
    alternates: { canonical: `/projects/${p.slug}/` },
    openGraph: { type: 'article', url: `${site.domain}/projects/${p.slug}/`, siteName: site.name, title, description: p.description, images: [{ url: '/og.png', width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description: p.description, images: ['/og.png'] },
  };
}

const H = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{children}</h2>;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const hasReal = p.shots.some((s) => s.image);
  const allReal = p.shots.every((s) => s.image);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CreativeWork', name: p.name, description: p.description, url: `${site.domain}/projects/${p.slug}/`, creator: { '@id': `${site.domain}/#person` } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site.domain}/#projects` },
        { '@type': 'ListItem', position: 3, name: p.name, item: `${site.domain}/projects/${p.slug}/` },
      ] },
    ],
  };

  return (
    <>
      <Nav prefix="/" current="#projects" />
      <main id="main" className="pb-24 pt-28">
        <div className="container-x">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-mist hover:text-accent"><ArrowLeft size={16} aria-hidden />All projects</Link>
          <header className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{p.name}</h1>
              <span className="chip !border-accent/40 !text-accent">{p.status}</span>
            </div>
            <p className="mt-2 text-mist">{p.kind} · <span className="text-white/90">{p.roleTitle}</span></p>
            <h2 className="sr-only">Project overview</h2>
            <p className="mt-5 text-lg leading-relaxed text-mist">{p.intro}</p>
          </header>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="card p-6" aria-labelledby="problem"><h2 id="problem" className="font-display text-xl font-semibold">The problem</h2><p className="mt-3 leading-relaxed text-mist">{p.problem}</p></section>
            <section className="card p-6" aria-labelledby="vision"><h2 id="vision" className="font-display text-xl font-semibold">Product vision</h2><p className="mt-3 leading-relaxed text-mist">{p.vision}</p></section>
          </div>

          <section id="gallery" className="mt-14 scroll-mt-24" aria-labelledby="gallery-title">
            <H id="gallery-title">Interface previews</H>
            <p className="mt-2 max-w-2xl text-sm text-mist">
              {allReal ? 'Screenshots from the project. Select an image to enlarge it.' : hasReal ? 'Each image is labelled as a real screenshot or a UI concept. Select an image to enlarge it.' : 'These are UI concepts: design explorations of the intended interface, not screenshots of working software. Select an image to enlarge it.'}
            </p>
            <div className="mt-6"><Gallery slug={p.slug} shots={p.shots} /></div>
          </section>

          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="space-y-12">
              <section aria-labelledby="objective"><H id="objective">Objective</H><p className="mt-3 leading-relaxed text-mist">{p.objective}</p></section>
              {p.workDone.length > 0 && <section aria-labelledby="done"><H id="done">Development work so far</H>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-mist">{p.workDone.map((w) => <li key={w}>{w}</li>)}</ul></section>}
              <section aria-labelledby="features"><H id="features">{p.featuresHeading}</H>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="card flex gap-3 p-4 text-sm leading-relaxed text-mist"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{f}</li>)}</ul>
                {p.status !== 'Completed' && <p className="mt-3 text-sm text-mist">This project is {p.status.toLowerCase()}, so features are at different stages and may change.</p>}
              </section>
              {p.decisions.length > 0 && <section aria-labelledby="decisions"><H id="decisions">{p.decisionsHeading}</H>
                <ul className="mt-4 space-y-3">{p.decisions.map((d) => <li key={d.title} className="card p-4"><p className="font-medium">{d.title}</p><p className="mt-1 text-sm leading-relaxed text-mist">{d.text}</p></li>)}</ul></section>}
              {p.challenges.length > 0 && <section aria-labelledby="challenges"><H id="challenges">Challenges and approach</H>
                <ul className="mt-4 space-y-3">{p.challenges.map((c) => <li key={c.title} className="card p-4"><p className="font-medium">{c.title}</p><p className="mt-1 text-sm leading-relaxed text-mist">{c.text}</p></li>)}</ul></section>}
              <section aria-labelledby="walk"><H id="walk">Interface walkthrough</H>
                <ol className="mt-4 space-y-4">{p.shots.map((s, n) => (
                  <li key={s.id} className="card flex gap-4 p-4"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent/15 text-sm font-semibold text-accent">{n + 1}</span><div><p className="font-medium">{s.title}</p><p className="mt-1 text-sm leading-relaxed text-mist">{s.explains}</p></div></li>
                ))}</ol>
              </section>
            </div>
            <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
              <section className="card p-5" aria-labelledby="status"><h2 id="status" className="font-display text-lg font-semibold">Current status</h2><p className="mt-2 text-sm leading-relaxed text-mist"><span className="font-medium text-accent">{p.status}.</span> {p.statusNote.replace(/^(In development|Concept)\.\s*/, '')}</p></section>
              <section className="card p-5" aria-labelledby="role"><h2 id="role" className="font-display text-lg font-semibold">My role</h2><p className="mt-1 text-sm font-medium text-white/90">{p.roleTitle}</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-mist">{p.role.map((r) => <li key={r}>{r}</li>)}</ul></section>
              <section className="card p-5" aria-labelledby="tech"><h2 id="tech" className="font-display text-lg font-semibold">{p.technologies.length ? p.techLabel : 'Focus areas'}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">{(p.technologies.length ? p.technologies : p.focus).map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                {p.technologies.length > 0 && p.techLabel !== 'Technologies used' && <p className="mt-3 text-xs text-mist">These describe the intended direction, not a finished system.</p>}</section>
              <section className="card p-5" aria-labelledby="links"><h2 id="links" className="font-display text-lg font-semibold">Links</h2>
                {p.github || p.liveUrl || p.caseStudyUrl ? (
                  <div className="mt-3 flex flex-col gap-2 text-sm">
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mist hover:text-accent"><ExternalLink size={16} aria-hidden />View live project</a>}
                    {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mist hover:text-accent"><GithubIcon className="h-4 w-4" />GitHub repository</a>}
                    {p.caseStudyUrl && <a href={p.caseStudyUrl} className="inline-flex items-center gap-2 text-mist hover:text-accent"><FileText size={16} aria-hidden />Case study</a>}
                  </div>
                ) : <p className="mt-2 text-sm text-mist">No public links yet. They will appear here when available.</p>}
              </section>
            </aside>
          </div>

          <section className="card mt-16 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center" aria-label="Work with me">
            <p className="max-w-xl text-lg">Need a similar product designed and built? I&apos;d be glad to talk it through.</p>
            <Link href="/#contact" className="btn btn-primary">Start a project<ArrowRight size={16} aria-hidden /></Link>
          </section>

          <nav aria-label="Other projects" className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            <Link href={`/projects/${prev.slug}/`} className="card flex items-center gap-3 p-4 transition-colors hover:border-accent/50"><ArrowLeft size={18} className="text-accent" aria-hidden /><span><span className="block text-xs text-mist">Previous project</span><span className="font-display font-semibold">{prev.name}</span></span></Link>
            <Link href={`/projects/${next.slug}/`} className="card flex items-center justify-end gap-3 p-4 text-right transition-colors hover:border-accent/50"><span><span className="block text-xs text-mist">Next project</span><span className="font-display font-semibold">{next.name}</span></span><ArrowRight size={18} className="text-accent" aria-hidden /></Link>
          </nav>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Footer prefix="/" />
    </>
  );
}