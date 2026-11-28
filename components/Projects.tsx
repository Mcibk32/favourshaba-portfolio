import { ExternalLink, FileText } from 'lucide-react';
import Image from 'next/image';
import { projects, type Project } from '@/data/site';
import { GithubIcon } from './Icons';
import { mocks } from './Mockups';
import Reveal from './Reveal';

function Visual({ p }: { p: Project }) {
  const Mock = mocks[p.slug];
  if (p.thumbnail) return <Image src={p.thumbnail} alt={`Screenshot of ${p.name}`} width={800} height={500} className="h-full w-full object-cover" />;
  return (
    <div className="relative h-full" role="img" aria-label={`Concept mockup for ${p.name}. Not a screenshot of working software.`}>
      {Mock && <Mock />}
      <span className="tag-concept absolute right-3 top-3 bg-ink">Concept mockup</span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section border-t border-line/60" aria-labelledby="projects-title">
      <div className="container-x">
        <h2 id="projects-title" className="h2">Featured Projects</h2>
        <p className="lead">Product and website projects I&apos;m designing and building. Each one shows its current status, and links appear only where they exist.</p>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 2) * 90} className="h-full">
                <article className="card flex h-full flex-col overflow-hidden transition-colors hover:border-mint/50">
                  <div className="h-52 shrink-0 overflow-hidden border-b border-line bg-[#0D1626]"><Visual p={p} /></div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                      <span className="chip !border-mint/40 !text-mint">{p.status}</span>
                    </div>
                    <p className="mt-1 text-sm text-mist">{p.kind}</p>
                    <p className="mt-3 leading-relaxed text-mist">{p.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={p.technologies.length ? 'Technologies used' : 'Focus areas'}>
                      {(p.technologies.length ? p.technologies : p.focus).map((t) => <li key={t} className="chip">{t}</li>)}
                    </ul>
                    {p.notes.length > 0 && (
                      <details className="group mt-5 rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm">
                        <summary className="cursor-pointer list-none font-medium text-white marker:hidden">Design and development notes</summary>
                        <div className="mt-3 space-y-3 text-mist">
                          {p.notes.map((n) => (
                            <div key={n.heading}><p className="font-medium text-white/90">{n.heading}</p><ul className="mt-1 list-disc space-y-1 pl-5">{n.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
                          ))}
                        </div>
                      </details>
                    )}
                    <div className="mt-auto flex flex-wrap gap-4 pt-6 text-sm">
                      {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mist hover:text-mint"><GithubIcon className="h-4 w-4" />GitHub</a>}
                      {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mist hover:text-mint"><ExternalLink size={16} aria-hidden />Live demo</a>}
                      {p.caseStudyUrl && <a href={p.caseStudyUrl} className="inline-flex items-center gap-2 text-mist hover:text-mint"><FileText size={16} aria-hidden />Case study</a>}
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
