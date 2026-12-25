'use client';
import Image from 'next/image';
import type { Shot } from '@/data/site';
import { ConceptScreen } from './Mockups';
import { useLanguage } from '@/lib/i18n';

/** A real screenshot when `shot.image` is set, otherwise a clearly labelled UI concept. */
export default function ShotView({ slug, shot, priority = false, badge = true }: { slug: string; shot: Shot; priority?: boolean; badge?: boolean }) {
  const { t } = useLanguage();
  const real = Boolean(shot.image);
  const size = shot.imageSize ?? (shot.device === 'mobile' ? { w: 600, h: 1240 } : { w: 1280, h: 800 });
  const previewAlt = real ? `${t('Screenshot')}: ${t(shot.title)}` : `${t('UI Concept')}: ${t(shot.title)} — ${t('Design preview, not a live product screen')}`;
  return (
    <div className="relative">
      {real ? (
        <Image src={shot.image} alt={previewAlt} width={size.w} height={size.h} loading={priority ? 'eager' : 'lazy'} sizes="(min-width: 1024px) 60vw, 100vw" className="h-auto w-full" />
      ) : (
        <ConceptScreen slug={slug} id={shot.id} device={shot.device} label={previewAlt} />
      )}
      {badge && <span className={`absolute right-2.5 top-2.5 rounded-md border px-2 py-0.5 text-[11px] font-medium ${real ? 'border-accent/60 bg-ink/90 text-accent' : 'tag-concept border-dashed bg-ink/90'}`}>{real ? t('Screenshot') : t('UI Concept')}</span>}
    </div>
  );
}
