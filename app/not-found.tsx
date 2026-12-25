'use client';
import Link from 'next/link';
import { localizePath, useLanguage } from '@/lib/i18n';

export default function NotFound() {
  const { t, language } = useLanguage();
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-display text-7xl font-semibold text-accent">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold">{t("This page doesn't exist")}</h1>
        <p className="mt-3 text-mist">{t('The link may be broken or the page may have moved.')}</p>
        <Link href={localizePath("/", language)} className="btn btn-primary mt-8">{t('Back to the portfolio')}</Link>
      </div>
    </main>
  );
}
