'use client';
import { Check } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { whyMe } from '@/data/site';

export default function WhyMe() {
  const { t } = useLanguage();
  return (
    <section id="why" className="section border-t border-line/60" aria-labelledby="why-title">
      <div className="container-x">
        <h2 id="why-title" className="h2">{t('Why Work With Me')}</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-7 md:grid-cols-2">
          {whyMe.map((w) => (
            <li key={t(w.title)} className="flex gap-4">
              <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent"><Check size={14} aria-hidden /></span>
              <div><h3 className="font-medium">{t(w.title)}</h3><p className="mt-1 text-mist">{t(w.text)}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
