import { skillGroups } from '@/data/site';
import { Icon } from './Icons';

export default function Skills() {
  return (
    <section id="skills" className="section border-t border-line/60" aria-labelledby="skills-title">
      <div className="container-x">
        <h2 id="skills-title" className="h2">Technical Skills</h2>
        <p className="lead">The tools and disciplines I use to design and build digital products.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={g.title} className="card p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-raise text-mint"><Icon name={g.icon} size={20} /></span>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => <li key={s} className="chip !text-sm !text-white/90">{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-mist">My backend and database experience comes mainly from building Checkscrow, which is still in development.</p>
      </div>
    </section>
  );
}
