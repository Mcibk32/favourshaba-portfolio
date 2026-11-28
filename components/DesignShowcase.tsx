import { Compass, Route, Eraser, Accessibility, Network } from 'lucide-react';
import Reveal from './Reveal';

const Concept = () => <span className="tag-concept">Concept design</span>;
const Frame = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <figure className="card overflow-hidden">
    <div className="relative bg-[#0D1626]">{children}</div>
    <figcaption className="flex items-center justify-between border-t border-line px-4 py-3 text-sm"><span>{title}</span><Concept /></figcaption>
  </figure>
);
const B = ({ w = 'w-full', c = 'bg-line', h = 'h-2' }: { w?: string; c?: string; h?: string }) => <div className={`${h} rounded ${w} ${c}`} />;

const ux = [
  { icon: Compass, t: 'Understanding user needs', d: 'Start with who the product is for and what they are trying to get done.' },
  { icon: Network, t: 'Organising information', d: 'Group and label content so people find things without thinking.' },
  { icon: Route, t: 'Intuitive user journeys', d: 'Map the shortest clear path from the first screen to the goal.' },
  { icon: Eraser, t: 'Reducing friction', d: 'Remove steps, fields and decisions that do not earn their place.' },
  { icon: Accessibility, t: 'Accessible experiences', d: 'Readable contrast, keyboard support and clear focus from the start.' },
];

export default function DesignShowcase() {
  return (
    <section id="design" className="section border-t border-line/60" aria-labelledby="design-title">
      <div className="container-x">
        <h2 id="design-title" className="h2">Thoughtful Design. Better Digital Experiences.</h2>
        <p className="lead">I approach design with a focus on clarity, usability, consistency and the needs of the people using the product.</p>
        <p className="mt-3 text-sm text-mist">The designs below are original concept pieces made for this portfolio. They are not commissioned client work.</p>

        <h3 className="mt-14 font-display text-2xl font-semibold">Interface Design</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Frame title="Web application interface">
            <div className="flex h-56">
              <div className="w-1/4 space-y-2 border-r border-line p-3"><B c="bg-mint" w="w-2/3" />{[0, 1, 2, 3].map((i) => <B key={i} w="w-5/6" />)}</div>
              <div className="flex-1 space-y-3 p-4"><B w="w-1/3" c="bg-white/80" h="h-3" /><div className="grid grid-cols-2 gap-2"><div className="h-14 rounded-lg bg-raise" /><div className="h-14 rounded-lg bg-raise" /></div><div className="h-16 rounded-lg border border-line" /></div>
            </div>
          </Frame>
          <Frame title="Mobile application screens">
            <div className="flex h-56 items-center justify-center gap-4 py-4">
              {[0, 1].map((n) => (
                <div key={n} className="h-full w-28 rounded-2xl border border-line bg-ink p-2.5">
                  <B w="w-1/2" c="bg-mist/40" />
                  <div className="mt-3 space-y-2">{n ? <><div className="h-12 rounded-lg bg-raise" /><B /><B w="w-3/4" /></> : <><B w="w-4/5" c="bg-white/80" h="h-3" /><B /><div className="h-6 rounded-lg bg-mint" /></>}</div>
                  <div className="mt-6 flex justify-around"><i className="h-2 w-2 rounded-full bg-mint" /><i className="h-2 w-2 rounded-full bg-line" /><i className="h-2 w-2 rounded-full bg-line" /></div>
                </div>
              ))}
            </div>
          </Frame>
          <Frame title="Dashboard layout">
            <div className="h-56 space-y-3 p-4">
              <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="rounded-lg bg-raise p-2"><B w="w-1/2" /><div className="mt-2 h-3 w-2/3 rounded bg-white/80" /></div>)}</div>
              <div className="flex h-24 items-end gap-2 rounded-lg border border-line p-3">{[40, 65, 50, 80, 60, 90, 70].map((h, i) => <i key={i} className="flex-1 rounded-sm bg-mint/70" style={{ height: `${h}%` }} />)}</div>
              <B /><B w="w-3/4" />
            </div>
          </Frame>
          <Frame title="Landing page design">
            <div className="h-56 space-y-3 p-4">
              <div className="flex justify-between"><B w="w-16" c="bg-mist/40" /><B w="w-24" /></div>
              <div className="pt-3"><B w="w-4/5" c="bg-white/90" h="h-4" /><div className="mt-2"><B w="w-3/5" c="bg-white/90" h="h-4" /></div></div>
              <B w="w-2/3" /><div className="h-7 w-24 rounded-lg bg-mint" />
              <div className="grid grid-cols-3 gap-2 pt-2"><div className="h-10 rounded-lg bg-raise" /><div className="h-10 rounded-lg bg-raise" /><div className="h-10 rounded-lg bg-raise" /></div>
            </div>
          </Frame>
        </div>

        <h3 className="mt-16 font-display text-2xl font-semibold">User Experience</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ux.map(({ icon: I, t, d }) => (
            <li key={t} className="card p-5"><I size={20} className="text-mint" aria-hidden /><h4 className="mt-3 font-medium">{t}</h4><p className="mt-1.5 text-sm leading-relaxed text-mist">{d}</p></li>
          ))}
        </ul>

        <h3 className="mt-16 font-display text-2xl font-semibold">Wireframes and Prototypes</h3>
        <p className="mt-2 max-w-2xl text-mist">The same sign-up screen at two stages: a low-fidelity wireframe to settle structure, then a high-fidelity prototype screen.</p>
        <Reveal className="mt-6 grid gap-5 md:grid-cols-2">
          <figure className="card flex flex-col justify-between p-5">
            <div className="mx-auto max-w-[15rem] space-y-3 rounded-xl border-2 border-dashed border-mist/40 p-4">
              <div className="h-5 w-1/2 border border-mist/40" /><div className="h-8 border border-mist/40" /><div className="h-8 border border-mist/40" /><div className="grid h-9 place-items-center border border-mist/40 text-xs text-mist">Button</div>
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-sm"><span>Wireframe</span><Concept /></figcaption>
          </figure>
          <figure className="card flex flex-col justify-between p-5">
            <div className="mx-auto max-w-[15rem] space-y-3 rounded-xl border border-line bg-ink p-4">
              <div className="font-display text-lg font-semibold">Create account</div>
              <div className="rounded-lg border border-line bg-raise px-3 py-2 text-xs text-mist">Email address</div>
              <div className="rounded-lg border border-mint/60 bg-raise px-3 py-2 text-xs text-mist">Password</div>
              <div className="rounded-lg bg-mint py-2.5 text-center text-sm font-semibold text-ink">Continue</div>
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-sm"><span>Prototype screen</span><Concept /></figcaption>
          </figure>
        </Reveal>
        <p className="mt-6 text-sm text-mist">Explore selected interface concepts, wireframes and prototype explorations that demonstrate my approach to user experience and digital product design.</p>

        <h3 className="mt-16 font-display text-2xl font-semibold">Design Systems</h3>
        <div className="card mt-6 grid gap-8 p-6 md:grid-cols-2 lg:grid-cols-3">
          <div><p className="mb-3 text-sm text-mist">Typography</p><p className="font-display text-3xl font-semibold">Heading</p><p className="font-display text-xl font-medium">Subheading</p><p className="mt-1 text-mist">Body text for comfortable reading.</p></div>
          <div><p className="mb-3 text-sm text-mist">Colour palette</p><ul className="flex flex-wrap gap-2">{[['#0A101F', 'Ink'], ['#111B2E', 'Panel'], ['#9AA7BD', 'Mist'], ['#5EEAC0', 'Mint'], ['#FFFFFF', 'White']].map(([c, n]) => <li key={c} className="text-center text-[11px] text-mist"><i className="mb-1 block h-10 w-10 rounded-lg border border-line" style={{ background: c }} />{n}</li>)}</ul></div>
          <div><p className="mb-3 text-sm text-mist">Buttons</p><div className="flex flex-wrap gap-2"><span className="btn btn-primary !py-2">Primary</span><span className="btn btn-ghost !py-2">Secondary</span></div><p className="mb-3 mt-5 text-sm text-mist">Form elements</p><div className="space-y-2"><div className="rounded-lg border border-line bg-ink px-3 py-2 text-sm text-mist">Text field</div><label className="flex items-center gap-2 text-sm text-mist"><i className="grid h-4 w-4 place-items-center rounded bg-mint text-[10px] font-bold text-ink">✓</i>Checkbox</label></div></div>
          <div><p className="mb-3 text-sm text-mist">Card</p><div className="rounded-2xl border border-line bg-raise p-4"><p className="font-medium">Card title</p><p className="mt-1 text-sm text-mist">Supporting copy inside a reusable card.</p></div></div>
          <div className="lg:col-span-2"><p className="mb-3 text-sm text-mist">Navigation pattern</p><div className="flex flex-wrap items-center gap-1 rounded-xl border border-line bg-ink p-2 text-sm"><span className="px-3 py-1.5 font-display font-semibold">Brand</span><span className="ml-auto rounded-lg bg-raise px-3 py-1.5 text-mint">Active</span><span className="px-3 py-1.5 text-mist">Link</span><span className="px-3 py-1.5 text-mist">Link</span></div></div>
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm text-mist"><Concept /> Reusable components, shown with this site&apos;s own tokens.</p>
      </div>
    </section>
  );
}
