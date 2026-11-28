'use client';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

/** Draws fixed-size markup at (w × h) and scales it to the width of its container, so concept screens stay proportional and never overflow. */
export default function Scaled({ w, h, children, role, 'aria-label': label }: { w: number; h: number; children: ReactNode; role?: string; 'aria-label'?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.5);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setS(el.clientWidth / w);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} role={role} aria-label={label} className="relative w-full select-none overflow-hidden" style={{ aspectRatio: `${w} / ${h}` }}>
      <div aria-hidden style={{ width: w, height: h, transform: `scale(${s})`, transformOrigin: '0 0' }}>{children}</div>
    </div>
  );
}
