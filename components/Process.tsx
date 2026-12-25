'use client';
import { workProcess } from '@/data/site';
import { useLanguage } from '@/lib/i18n';
import Reveal from './Reveal';

export default function Process() {
  const { t } = useLanguage();
  return (
    <section id="process" className="section border-t border-line/60" aria-labelledby="process-title">
      <div className="container-x">
        <h2 id="process-title" className="h2">{t('From Idea to Implementation.')}</h2>
        <p className="lead">{t('A clear workflow keeps projects predictable, from the first conversation to launch.')}</p>
        <ol className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {workProcess.map((s, i) => (
            <li key={t(s.title)}>
              <Reveal delay={i * 70}>
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-accent text-sm font-semibold text-accent">{i + 1}</span>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{t(s.title)}</h3>
                <p className="mt-1.5 text-mist">{t(s.text)}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
