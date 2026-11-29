import { ArrowDown } from 'lucide-react';
import Link from 'next/link';
import { projects, site } from '@/data/site';
import { GithubIcon } from './Icons';

function DesignToCode() {
  return (
    <div className="relative mx-auto w-full max-w-md" role="img" aria-label="Illustration: an interface wireframe beside the code that builds it">
      <div className="card rise p-4 shadow-2xl shadow-black/40" style={{ animationDelay: '.15s' }}>
        <div className="mb-3 flex items-center justify-between">
          <span className="chip">Design frame</span>
          <span className="tag-concept">Illustration</span>
        </div>
        <div className="rounded-xl border border-line bg-ink p-3">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-16 rounded bg-mist/40" />
            <div className="flex gap-1.5"><div className="h-2 w-8 rounded bg-line" /><div className="h-2 w-8 rounded bg-line" /></div>
          </div>
          <div className="mt-4 space-y-2"><div className="h-4 w-4/5 rounded bg-white/90" /><div className="h-4 w-3/5 rounded bg-white/90" /><div className="h-2 w-2/3 rounded bg-mist/30" /></div>
          <div className="mt-4 flex gap-2"><div className="h-7 w-20 rounded-lg bg-mint" /><div className="h-7 w-20 rounded-lg border border-line" /></div>
          <div className="mt-4 grid grid-cols-3 gap-2"><div className="h-14 rounded-lg bg-raise" /><div className="h-14 rounded-lg bg-raise" /><div className="h-14 rounded-lg bg-raise" /></div>
        </div>
      </div>
      <div className="rise relative -mt-3 ml-8 rounded-2xl border border-mint/30 bg-[#0D1626] p-4 font-mono text-[13px] leading-6 shadow-2xl shadow-black/50" style={{ animationDelay: '.35s' }}>
        <div className="mb-2 flex gap-1.5" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" /></div>
        <p><span className="text-mist">{'<'}</span><span className="text-mint">Hero</span></p>
        <p className="pl-4"><span className="text-mist">title=</span><span className="text-white">&quot;Designed, then built&quot;</span></p>
        <p className="pl-4"><span className="text-mist">responsive</span> <span className="text-mist">accessible</span></p>
        <p><span className="text-mist">{'/>'}</span><span className="caret ml-1 inline-block h-4 w-1.5 translate-y-0.5 bg-mint" /></p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pt-40" aria-labelledby="hero-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          {site.showAvailability && (
            <p className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-sm text-mist">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-mint opacity-60 motion-safe:animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-mint" /></span>
              {site.availabilityText}
            </p>
          )}
          <h1 id="hero-title" className="rise font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.25rem]" style={{ animationDelay: '.05s' }}>
            Full-Stack Developer Building Websites, Web Applications &amp; Mobile Apps.
          </h1>
          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-mist" style={{ animationDelay: '.15s' }}>
            I&apos;m Favour Shaba, a full-stack, web and mobile app developer and UI/UX designer based in Istanbul. I design and build fast, responsive products with React, Next.js, TypeScript and Node.js for startups, businesses and international clients.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: '.25s' }}>
            <a href="#projects" className="btn btn-primary">View My Work <ArrowDown size={16} aria-hidden /></a>
            <a href="#contact" className="btn btn-ghost">Start a Project</a>
            {site.email && <a href={`mailto:${site.email}`} className="btn btn-ghost">Email me</a>}
          </div>
          <p className="rise mt-10 text-sm text-mist" style={{ animationDelay: '.3s' }}>Currently building</p>
          <ul className="rise mt-2 flex flex-wrap gap-2" style={{ animationDelay: '.32s' }} aria-label="Projects I am building">
            {projects.map((p) => <li key={p.slug}><Link href={`/projects/${p.slug}/`} className="chip !text-white/90 transition-colors hover:!border-mint/60 hover:!text-mint">{p.name}</Link></li>)}
          </ul>
          <div className="rise mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-mist" style={{ animationDelay: '.35s' }}>
            <ul className="flex flex-wrap gap-2" aria-label="Core technologies">
              {['React', 'Next.js', 'TypeScript', 'Node.js', 'React Native', 'Flutter'].map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-mint">
              <GithubIcon className="h-4 w-4" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <DesignToCode />
      </div>
    </section>
  );
}
