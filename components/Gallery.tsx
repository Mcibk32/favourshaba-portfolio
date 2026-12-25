'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { Shot } from '@/data/site';
import ShotView from './ShotView';
import { useLanguage } from '@/lib/i18n';

export default function Gallery({ slug, shots }: { slug: string; shots: Shot[] }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const close = () => { setOpen(null); opener.current?.focus(); };
  const step = (n: number) => setOpen((i) => (i === null ? i : (i + n + shots.length) % shots.length));
  const show = (i: number, e: React.MouseEvent<HTMLElement>) => { opener.current = e.currentTarget; setOpen(i); };

  const tile = (s: Shot, i: number, main = false) => (
    <figure key={s.id} className="min-w-0">
      <button type="button" onClick={(e) => show(i, e)} aria-label={`${t('Enlarge')}: ${t(s.title)}`}
        className={`group relative block w-full overflow-hidden rounded-xl border border-line bg-[#0D1626] text-left shadow-lg shadow-black/30 transition duration-300 hover:border-accent/50 ${s.device === 'mobile' ? 'mx-auto max-w-[240px]' : ''}`}>
        <ShotView slug={slug} shot={s} priority={main} />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 grid h-8 w-8 place-items-center rounded-full bg-ink/80 text-accent opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Expand size={15} aria-hidden /></span>
      </button>
      <figcaption className="mt-2 text-sm text-mist"><span className="font-medium text-white">{t(s.title)}</span></figcaption>
    </figure>
  );

  const cur = open !== null ? shots[open] : null;
  return (
    <>
      <div className="space-y-6">
        {tile(shots[0], 0, true)}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">{shots.slice(1).map((s, i) => tile(s, i + 1))}</div>
      </div>
      <dialog ref={dlg} onClose={() => setOpen(null)} onClick={(e) => e.target === dlg.current && close()} aria-label={t('Screenshot viewer')}
        className="m-auto w-[min(96vw,1100px)] max-w-none rounded-2xl border border-line bg-panel p-0 text-white backdrop:bg-black/80">
        {cur && (
          <div className="flex max-h-[92vh] flex-col p-3 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="font-display text-lg font-semibold">{t(cur.title)}</p>
              <button type="button" onClick={close} aria-label={t('Close viewer')} className="rounded-lg border border-line p-2 hover:border-accent hover:text-accent"><X size={18} aria-hidden /></button>
            </div>
            <div className={`min-h-0 flex-1 overflow-auto rounded-xl border border-line bg-[#0D1626] ${cur.device === 'mobile' ? 'mx-auto w-full max-w-[320px]' : ''}`}><ShotView slug={slug} shot={cur} badge /></div>
            <p className="mt-3 text-sm text-mist">{t(cur.explains)}</p>
            <div className="mt-3 flex items-center justify-between text-sm text-mist">
              <button type="button" onClick={() => step(-1)} className="btn btn-ghost !px-3 !py-2"><ChevronLeft size={16} aria-hidden />{t('Previous')}</button>
              <span>{(open ?? 0) + 1} / {shots.length}</span>
              <button type="button" onClick={() => step(1)} className="btn btn-ghost !px-3 !py-2">{t('Next')}<ChevronRight size={16} aria-hidden /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
