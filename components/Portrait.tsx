'use client';
import { site } from '@/data/site';
import { useLanguage } from '@/lib/i18n';

/** Real photograph: only cropped to 4:5 and resized. No retouching or regeneration. */
export default function Portrait() {
  const { t } = useLanguage();
  const set = (ext: 'avif' | 'webp') => [480, 800, 1120].map((w) => `/images/favour-${w}.${ext} ${w}w`).join(', ');
  const sizes = '(min-width: 1024px) 26rem, (min-width: 640px) 24rem, 88vw';
  return (
    <figure className="rise relative mx-auto w-full max-w-[15rem] sm:max-w-[26rem]" style={{ animationDelay: '.15s' }}>
      <div className="relative overflow-hidden rounded-3xl border border-line bg-panel shadow-2xl shadow-black/50 ring-1 ring-accent/10">
        <picture>
          <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
          <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
          <img src="/images/favour-800.webp" width={800} height={1000} alt={t(site.portraitAlt)} fetchPriority="high" decoding="async" className="block h-auto w-full" />
        </picture>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" aria-hidden="true" />
        <figcaption className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-sm">
          <span><span className="block font-display text-lg font-semibold">{site.name}</span><span className="text-white/75">{t(site.location)}</span></span>
        </figcaption>
      </div>
    </figure>
  );
}
