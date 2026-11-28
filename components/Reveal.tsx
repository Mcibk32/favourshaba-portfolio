'use client';
import { useEffect, useRef, useState } from 'react';

/** Subtle reveal for below-the-fold items. Content stays visible without JS or if already in view. */
export default function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'pending' | 'shown'>('idle');
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setState('pending');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setState('shown'); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} data-reveal={state === 'idle' ? undefined : state} style={state === 'shown' ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
