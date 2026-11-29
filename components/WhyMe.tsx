import { Check } from 'lucide-react';
import { whyMe } from '@/data/site';

export default function WhyMe() {
  return (
    <section id="why" className="section border-t border-line/60" aria-labelledby="why-title">
      <div className="container-x">
        <h2 id="why-title" className="h2">Why Work With Me</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-7 md:grid-cols-2">
          {whyMe.map((w) => (
            <li key={w.title} className="flex gap-4">
              <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent"><Check size={14} aria-hidden /></span>
              <div><h3 className="font-medium">{w.title}</h3><p className="mt-1 text-mist">{w.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
