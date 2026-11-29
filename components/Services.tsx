import Link from 'next/link';
import { projects, services } from '@/data/site';
import { Icon } from './Icons';

export default function Services() {
  return (
    <section id="services" className="section border-t border-line/60" aria-labelledby="services-title">
      <div className="container-x">
        <h2 id="services-title" className="h2">What I Can Build for You</h2>
        <p className="lead">From a single landing page to a full cross-platform product.</p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.title} className="card group flex flex-col p-6 transition-colors hover:border-accent/50">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-raise text-accent"><Icon name={s.icon} size={22} /></span>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mb-4 mt-2 leading-relaxed text-mist">{s.text}</p>
              <p className="mt-auto border-t border-line pt-4 text-sm text-white/90">{s.benefit}</p>
              {s.project && <Link href={`/projects/${s.project}/`} className="mt-3 text-sm text-accent hover:underline">Related project: {projects.find((p) => p.slug === s.project)?.name} (in development)</Link>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
