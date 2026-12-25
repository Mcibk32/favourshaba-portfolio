'use client';
import { nav, site } from '@/data/site';
import { useLanguage } from '@/lib/i18n';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer({ prefix = '' }: { prefix?: string }) {
  const { t, language } = useLanguage();
  const resolvedPrefix = language === 'tr' ? (prefix ? `/tr${prefix}` : '/tr/') : prefix;
  return (
    <footer className="border-t border-line bg-panel/50">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_auto]">
        <div>
          <p className="font-display text-xl font-semibold">{site.name}</p>
          <p className="mt-1 text-sm text-mist">{t(site.title)}</p>
          <p className="mt-4 max-w-sm text-sm text-mist">{t("Thanks for visiting. If you have a product to design or build, I'd like to hear about it.")}</p>
        </div>
        <nav aria-label={t('Footer navigation')}><ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-mist">{[...nav, { label: 'Services', href: '#services' }].map((n) => <li key={n.href}><a href={resolvedPrefix + n.href} className="hover:text-accent">{t(n.label)}</a></li>)}</ul></nav>
        <div className="flex gap-4 text-mist">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="hover:text-accent"><GithubIcon className="h-5 w-5" /></a>
          {site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="hover:text-accent"><LinkedinIcon className="h-5 w-5" /></a>}
        </div>
      </div>
      <p className="border-t border-line py-5 text-center text-sm text-mist">© {new Date().getFullYear()} {site.name}. {t('All rights reserved.')}</p>
    </footer>
  );
}
