'use client';
import { learning, skillGroups } from '@/data/site';
import { useLanguage } from '@/lib/i18n';
import { Icon } from './Icons';

export default function Skills() {
  const { t } = useLanguage();
  return (
    <section id="skills" className="section border-t border-line/60" aria-labelledby="skills-title">
      <div className="container-x">
        <h2 id="skills-title" className="h2">{t('Technical Skills')}</h2>
        <p className="lead">{t('Technologies I have used in my projects and public repositories, grouped by the kind of work they support.')}</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={t(g.title)} className="card p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-raise text-accent"><Icon name={g.icon} size={20} /></span>
                <h3 className="font-display text-lg font-semibold">{t(g.title)}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => <li key={s} className="chip !text-sm !text-white/90">{t(s)}</li>)}
              </ul>
            </div>
          ))}
        </div>
        {learning.length > 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-line p-6">
            <h3 className="font-display text-lg font-semibold">{t('Currently learning')}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{learning.map((s) => <li key={s} className="chip !text-sm">{s}</li>)}</ul>
          </div>
        )}
        <p className="mt-6 text-sm text-mist">{t('My backend and database experience comes mainly from building Checkscrow, which is still in development.')}</p>
      </div>
    </section>
  );
}
