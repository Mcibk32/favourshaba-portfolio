'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav, site } from '@/data/site';

export default function Nav({ prefix = '', current = '#home' }: { prefix?: string; current?: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(current);

  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-ink/85 backdrop-blur-md">
      <nav aria-label="Main" className="container-x flex h-16 items-center justify-between">
        <a href={`${prefix}#home`} className="font-display text-lg font-semibold tracking-tight" aria-label={`${site.name} — home`}>
          Favour<span className="text-accent">.</span>Shaba
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.filter((n) => n.href !== '#home' || true).map((n) => (
            <li key={n.href}>
              <a href={prefix + n.href} aria-current={active === n.href ? 'true' : undefined}
                className={`rounded-lg px-3 py-2 text-sm transition-colors hover:text-white ${active === n.href ? 'text-accent' : 'text-mist'}`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={`${prefix}#contact`} className="btn btn-primary hidden !py-2 sm:inline-flex">Let&apos;s Talk</a>
          <button type="button" className="rounded-lg border border-line p-2 lg:hidden" aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-b border-t border-line bg-ink lg:hidden">
          <ul className="container-x flex flex-col py-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={prefix + n.href} onClick={() => setOpen(false)} className={`block rounded-lg px-2 py-3 text-base ${active === n.href ? 'text-accent' : 'text-white'}`}>{n.label}</a>
              </li>
            ))}
            <li className="pt-2"><a href={`${prefix}#contact`} onClick={() => setOpen(false)} className="btn btn-primary w-full">Let&apos;s Talk</a></li>
          </ul>
        </div>
      )}
    </header>
  );
}
