'use client';
import { Children, cloneElement, isValidElement, type ReactNode } from 'react';
import { useLanguage } from '@/lib/i18n';
import Scaled from './Scaled';

/**
 * Original UI CONCEPT screens, drawn as markup (no image files, no layout shift).
 * They are NOT screenshots of working software and are always labelled "UI Concept".
 * Sample names and values are placeholders. When a real screenshot exists, set `image` on the shot in data/site.ts.
 */

function LocalizedMockupText({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const localize = (node: ReactNode): ReactNode => {
    if (typeof node === 'string') {
      const trimmed = node.trim();
      if (!trimmed) return node;
      const leading = node.slice(0, node.indexOf(trimmed));
      const trailing = node.slice(node.indexOf(trimmed) + trimmed.length);
      return leading + t(trimmed) + trailing;
    }
    if (Array.isArray(node)) return Children.map(node, (child) => localize(child));
    if (isValidElement<{ children?: ReactNode }>(node) && node.props.children !== undefined) {
      return cloneElement(node, undefined, localize(node.props.children));
    }
    return node;
  };
  return <>{localize(children)}</>;
}

export const DESKTOP = { w: 640, h: 400 };
export const PHONE = { w: 300, h: 620 };

function Win({ bg, children }: { bg: string; children: ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden text-white" style={{ background: bg }}>
      <div className="flex h-6 shrink-0 items-center gap-1.5 bg-black/40 px-3">
        {[0, 1, 2].map((i) => <i key={i} className="h-2 w-2 rounded-full bg-white/25" />)}
        <span className="ml-3 rounded bg-white/10 px-6 py-px text-[9px] text-white/50">UI concept</span>
      </div>
      <div className="min-h-0 flex-1"><LocalizedMockupText>{children}</LocalizedMockupText></div>
    </div>
  );
}
function Phone({ bg, children }: { bg: string; children: ReactNode }) {
  return (
    <div className="h-full w-full overflow-hidden rounded-[38px] border-[7px] border-[#1c1f26] text-white" style={{ background: bg }}>
      <div className="mx-auto mt-1.5 h-4 w-20 rounded-full bg-black" />
      <div className="px-4 pt-3"><LocalizedMockupText>{children}</LocalizedMockupText></div>
    </div>
  );
}
const Bar = ({ w = 'w-16', c = 'bg-white/15' }: { w?: string; c?: string }) => <i className={`block h-1.5 rounded ${w} ${c}`} />;
const Btn = ({ c, children, ghost }: { c: string; children: ReactNode; ghost?: boolean }) => (
  <span className={`inline-block rounded-md px-3 py-1.5 text-[10px] font-semibold ${ghost ? 'border border-white/20 text-white' : 'text-black'}`} style={ghost ? undefined : { background: c }}>{children}</span>
);
const Dot = ({ c }: { c: string }) => <i className="inline-block h-2 w-2 shrink-0 rounded-full" style={{ background: c }} />;

/* ───────────── CHECKSCROW (accent #34D399) ───────────── */
const CK = '#34D399';
const ckSteps = ['Terms agreed', 'Payment secured', 'Item delivered', 'Buyer confirms', 'Funds released'];

function CkLanding() {
  return (
    <Win bg="#0B1220">
      <div className="flex items-center justify-between px-6 py-3 text-[10px] text-white/60">
        <b className="text-[13px] text-white">Checkscrow</b>
        <div className="flex items-center gap-4"><span>How it works</span><span>Marketplace</span><span>Support</span><Btn c={CK}>Get started</Btn></div>
      </div>
      <div className="grid grid-cols-[1.1fr_1fr] items-center gap-6 px-8 pt-6">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: CK }}>Escrow for online trades</p>
          <p className="mt-2 font-display text-[28px] font-semibold leading-[1.05]">Trade with confidence, not guesswork.</p>
          <p className="mt-3 text-[11px] leading-relaxed text-white/60">Funds are held until the buyer confirms the order, so both sides know what happens next.</p>
          <div className="mt-4 flex gap-2"><Btn c={CK}>Start a trade</Btn><Btn c={CK} ghost>How it works</Btn></div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#111B2E] p-4">
          <p className="text-[10px] text-white/50">Trade summary</p>
          <p className="mt-1 text-sm font-semibold">Item · Sample listing</p>
          <div className="mt-3 space-y-2">{ckSteps.slice(0, 4).map((s, i) => (
            <div key={s} className="flex items-center gap-2 text-[10px]"><Dot c={i < 2 ? CK : '#2A3752'} /><span className={i < 2 ? 'text-white' : 'text-white/40'}>{s}</span></div>
          ))}</div>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 px-8 text-[10px] text-white/60">
        {['Agree terms', 'Fund escrow', 'Confirm and release'].map((t, i) => <div key={t} className="rounded-lg border border-white/10 bg-white/[.03] p-2.5"><b className="text-white">{i + 1}. {t}</b></div>)}
      </div>
    </Win>
  );
}
function CkDashboard() {
  return (
    <Win bg="#0B1220">
      <div className="grid h-full grid-cols-[110px_1fr]">
        <div className="space-y-1 border-r border-white/10 bg-[#0E172A] p-3 text-[10px] text-white/60">
          <b className="mb-3 block text-[12px] text-white">Checkscrow</b>
          {['Overview', 'Trades', 'Wallet', 'Disputes', 'Settings'].map((x, i) => <p key={x} className={`rounded-md px-2 py-1.5 ${i === 0 ? 'bg-[#34D399]/15 text-[#34D399]' : ''}`}>{x}</p>)}
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between"><p className="font-display text-base font-semibold">Overview</p><Btn c={CK}>New trade</Btn></div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-[10px]">
            {['Active trades', 'Held in escrow', 'Needs your action'].map((l) => <div key={l} className="rounded-lg border border-white/10 bg-[#111B2E] p-2.5"><p className="text-white/50">{l}</p><i className="mt-2 block h-3 w-10 rounded bg-white/80" /></div>)}
          </div>
          <p className="mb-1.5 mt-4 text-[10px] font-semibold text-white/70">Recent trades</p>
          <div className="space-y-1.5">{['Awaiting payment', 'In delivery', 'Awaiting confirmation', 'Completed'].map((s, i) => (
            <div key={s} className="flex items-center justify-between rounded-lg border border-white/10 bg-[#111B2E] px-3 py-2 text-[10px]"><span className="flex items-center gap-2"><i className="h-5 w-5 rounded bg-white/10" /><Bar w="w-24" /></span><span className="flex items-center gap-1.5 text-white/60"><Dot c={i === 3 ? CK : '#F5B73B'} />{s}</span></div>
          ))}</div>
        </div>
      </div>
    </Win>
  );
}
function CkTradeRoom() {
  return (
    <Win bg="#0B1220">
      <div className="grid h-full grid-cols-[1fr_1.15fr] gap-4 p-4">
        <div className="rounded-xl border border-white/10 bg-[#111B2E] p-4">
          <p className="text-[10px] text-white/50">Trade status</p>
          <div className="mt-3 space-y-3">{ckSteps.map((s, i) => (
            <div key={s} className="flex items-center gap-2.5 text-[11px]"><span className="grid h-4 w-4 place-items-center rounded-full text-[8px] font-bold text-black" style={{ background: i < 2 ? CK : i === 2 ? '#F5B73B' : '#2A3752' }}>{i < 2 ? '✓' : i + 1}</span><span className={i > 2 ? 'text-white/40' : ''}>{s}</span></div>
          ))}</div>
        </div>
        <div className="space-y-2.5">
          <div className="flex gap-3 rounded-xl border border-white/10 bg-[#111B2E] p-3"><i className="h-12 w-12 shrink-0 rounded-lg bg-white/10" /><div className="space-y-1.5 text-[10px]"><b className="text-[12px]">Sample item</b><Bar w="w-28" /><span className="inline-block rounded bg-[#34D399]/15 px-1.5 py-0.5 text-[#34D399]">Funds secured</span></div></div>
          <div className="grid grid-cols-2 gap-2 text-[10px]">{['Buyer', 'Seller'].map((r) => <div key={r} className="rounded-xl border border-white/10 bg-[#111B2E] p-3"><p className="text-white/50">{r}</p><div className="mt-2 flex items-center gap-2"><i className="h-5 w-5 rounded-full bg-white/15" /><Bar w="w-12" /></div></div>)}</div>
          <div className="flex gap-2"><Btn c={CK}>Confirm delivery</Btn><Btn c={CK} ghost>Open a dispute</Btn></div>
          <div className="rounded-xl border border-white/10 bg-[#111B2E] p-3 text-[10px] text-white/50">Messages<div className="mt-2 space-y-1.5"><Bar w="w-3/4" /><Bar w="w-1/2" /></div></div>
        </div>
      </div>
    </Win>
  );
}
function CkPayment() {
  return (
    <Win bg="#0B1220">
      <div className="grid h-full grid-cols-[1fr_1fr] gap-4 p-4">
        <div className="space-y-3">
          <div className="rounded-xl p-4 text-[#0B1220]" style={{ background: `linear-gradient(135deg, ${CK}, #1FA97A)` }}><p className="text-[10px] font-medium">Wallet balance</p><i className="mt-2 block h-4 w-24 rounded bg-[#0B1220]/80" /><div className="mt-4 flex gap-2 text-[10px] font-semibold"><span className="rounded-md bg-[#0B1220] px-3 py-1 text-white">Add funds</span><span className="rounded-md bg-white/60 px-3 py-1">Withdraw</span></div></div>
          <div className="rounded-xl border border-white/10 bg-[#111B2E] p-3 text-[10px]"><p className="mb-2 font-semibold text-white/70">Recent activity</p><div className="space-y-2">{[0, 1, 2].map((i) => <div key={i} className="flex items-center justify-between"><span className="flex items-center gap-2"><i className="h-4 w-4 rounded-full bg-white/10" /><Bar w="w-20" /></span><Bar w="w-8" c="bg-white/30" /></div>)}</div></div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#111B2E] p-4 text-[11px]">
          <b>Fund this trade</b>
          <div className="mt-3 space-y-2">{['Card', 'Bank transfer', 'USSD', 'Wallet balance'].map((m, i) => <div key={m} className={`flex items-center justify-between rounded-lg border px-3 py-2 ${i === 1 ? 'border-[#34D399] bg-[#34D399]/10' : 'border-white/10'}`}>{m}<Dot c={i === 1 ? CK : '#2A3752'} /></div>)}</div>
          <div className="mt-4"><Btn c={CK}>Continue to payment</Btn></div>
        </div>
      </div>
    </Win>
  );
}
function CkMobile() {
  return (
    <Phone bg="#0B1220">
      <div className="flex items-center justify-between"><b className="font-display text-sm">Trade</b><span className="rounded bg-[#34D399]/15 px-2 py-0.5 text-[9px] text-[#34D399]">Funds secured</span></div>
      <div className="mt-4 flex gap-3 rounded-xl border border-white/10 bg-[#111B2E] p-3"><i className="h-14 w-14 shrink-0 rounded-lg bg-white/10" /><div className="space-y-2 pt-1"><b className="text-[12px]">Sample item</b><Bar w="w-24" /></div></div>
      <div className="mt-5 space-y-4 rounded-xl border border-white/10 bg-[#111B2E] p-4">{ckSteps.map((s, i) => <div key={s} className="flex items-center gap-3 text-[12px]"><span className="grid h-5 w-5 place-items-center rounded-full text-[9px] font-bold text-black" style={{ background: i < 2 ? CK : i === 2 ? '#F5B73B' : '#2A3752' }}>{i < 2 ? '✓' : i + 1}</span><span className={i > 2 ? 'text-white/40' : ''}>{s}</span></div>)}</div>
      <div className="mt-5 space-y-2 text-center text-[12px] font-semibold"><p className="rounded-xl py-3 text-black" style={{ background: CK }}>Confirm delivery</p><p className="rounded-xl border border-white/15 py-3">Open a dispute</p></div>
    </Phone>
  );
}

/* ───────────── JUKWAA (accent #F2A541) ───────────── */
const JK = '#F2A541';
const JkSide = ({ active = 0 }: { active?: number }) => (
  <div className="space-y-1 border-r border-white/10 p-3 text-[10px] text-white/60">
    <b className="mb-3 block font-display text-[13px] text-white">Jukwaa<span style={{ color: JK }}>.</span></b>
    {['Home', 'Explore', 'Communities', 'Messages', 'Profile'].map((x, i) => <p key={x} className={`rounded-md px-2 py-1.5 ${i === active ? 'bg-[#F2A541]/15 text-[#F2A541]' : ''}`}>{x}</p>)}
  </div>
);
const JkPost = ({ n }: { n: string }) => (
  <div className="rounded-xl border border-white/10 bg-[#1A1714] p-3">
    <div className="flex items-center gap-2 text-[10px]"><i className="h-6 w-6 rounded-full" style={{ background: JK, opacity: 0.7 }} /><div><b>{n}</b><p className="text-white/40">Sample post</p></div></div>
    <div className="mt-2 space-y-1.5"><Bar w="w-full" /><Bar w="w-4/5" /></div>
    <div className="mt-2.5 flex gap-4 text-[9px] text-white/40"><span>Like</span><span>Reply</span><span>Share</span></div>
  </div>
);
function JkFeed() {
  return (
    <Win bg="#12100E">
      <div className="grid h-full grid-cols-[105px_1fr_150px]">
        <JkSide />
        <div className="space-y-2.5 p-3">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#1A1714] p-2.5 text-[10px] text-white/40"><i className="h-6 w-6 rounded-full bg-white/15" />Share something with the community…<span className="ml-auto"><Btn c={JK}>Post</Btn></span></div>
          <JkPost n="Sample member" /><JkPost n="Sample member" />
        </div>
        <div className="space-y-2 border-l border-white/10 p-3 text-[10px]"><b className="text-white/80">Communities to explore</b>{['Technology', 'Music', 'Culture'].map((c) => <div key={c} className="flex items-center justify-between rounded-lg bg-white/[.04] px-2 py-1.5"><span>{c}</span><span style={{ color: JK }}>Join</span></div>)}</div>
      </div>
    </Win>
  );
}
function JkProfile() {
  return (
    <Win bg="#12100E">
      <div className="grid h-full grid-cols-[105px_1fr]">
        <JkSide active={4} />
        <div>
          <div className="h-20" style={{ background: `linear-gradient(120deg, #3A2A12, ${JK}55)` }} />
          <div className="-mt-6 px-4"><i className="block h-14 w-14 rounded-full border-4 border-[#12100E] bg-white/25" /><div className="mt-1 flex items-center justify-between"><div><b className="text-[13px]">Sample member</b><p className="text-[10px] text-white/50">@sample · Lagos</p></div><Btn c={JK}>Follow</Btn></div>
            <div className="mt-3 flex gap-5 border-b border-white/10 pb-2 text-[10px] text-white/50">{['Posts', 'Replies', 'Media', 'Communities'].map((t, i) => <span key={t} className={i === 0 ? 'text-[#F2A541]' : ''}>{t}</span>)}</div>
            <div className="mt-2.5"><JkPost n="Sample member" /></div></div>
        </div>
      </div>
    </Win>
  );
}
function JkCreate() {
  return (
    <Win bg="#12100E">
      <div className="relative grid h-full place-items-center p-4">
        <div className="absolute inset-0 grid grid-cols-[105px_1fr] opacity-30"><JkSide /><div className="space-y-2.5 p-3"><JkPost n="Sample member" /><JkPost n="Sample member" /></div></div>
        <div className="relative w-[78%] rounded-2xl border border-white/15 bg-[#1D1915] p-4 shadow-2xl">
          <div className="flex items-center justify-between text-[11px]"><b>Create post</b><span className="text-white/40">✕</span></div>
          <div className="mt-3 flex gap-2"><i className="h-7 w-7 shrink-0 rounded-full bg-white/20" /><div className="h-16 flex-1 rounded-lg border border-white/10 bg-black/20 p-2 text-[10px] text-white/35">What&apos;s on your mind?</div></div>
          <div className="mt-3 flex items-center justify-between text-[10px] text-white/60"><span className="flex gap-3"><span>Photo</span><span>Video</span><span>Poll</span></span><span className="rounded border border-white/15 px-2 py-0.5">Community ▾</span></div>
          <div className="mt-3 text-right"><Btn c={JK}>Post</Btn></div>
        </div>
      </div>
    </Win>
  );
}
function JkCommunities() {
  const names = ['Technology', 'Music', 'Art and design', 'Startups', 'Language', 'Culture'];
  return (
    <Win bg="#12100E">
      <div className="grid h-full grid-cols-[105px_1fr]">
        <JkSide active={2} />
        <div className="p-4">
          <p className="font-display text-base font-semibold">Discover communities</p>
          <div className="mt-2 rounded-lg border border-white/10 bg-[#1A1714] px-3 py-1.5 text-[10px] text-white/35">Search communities…</div>
          <div className="mt-3 grid grid-cols-3 gap-2">{names.map((n, i) => (
            <div key={n} className="overflow-hidden rounded-xl border border-white/10 bg-[#1A1714]"><div className="h-12" style={{ background: `linear-gradient(120deg, #2A1F12, ${JK}${['66', '44', '55', '33', '77', '40'][i]})` }} /><div className="p-2 text-[10px]"><b>{n}</b><p className="mt-0.5 text-white/40">Sample community</p><p className="mt-1.5" style={{ color: JK }}>Join</p></div></div>
          ))}</div>
        </div>
      </div>
    </Win>
  );
}
function JkMobile() {
  return (
    <Phone bg="#12100E">
      <div className="flex items-center justify-between"><b className="font-display text-base">Jukwaa<span style={{ color: JK }}>.</span></b><i className="h-6 w-6 rounded-full bg-white/20" /></div>
      <div className="mt-3 flex gap-2 text-[10px]">{['For you', 'Following', 'Communities'].map((t, i) => <span key={t} className={`rounded-full px-3 py-1 ${i === 0 ? 'bg-[#F2A541] font-semibold text-black' : 'bg-white/10 text-white/60'}`}>{t}</span>)}</div>
      <div className="mt-3 space-y-2.5"><JkPost n="Sample member" /><JkPost n="Sample member" /></div>
      <div className="mt-4 flex justify-around rounded-2xl bg-[#1A1714] py-3 text-[10px] text-white/60">{['Home', 'Explore', '+', 'Chats', 'Me'].map((x, i) => <span key={x} className={i === 0 ? 'text-[#F2A541]' : ''}>{x}</span>)}</div>
    </Phone>
  );
}

/* ───────────── AURELIA GLOBAL (navy + gold) ───────────── */
const GD = '#C9A24B';
const AuNav = () => (
  <div className="flex items-center justify-between px-6 py-3 text-[10px] text-white/70">
    <b className="font-display text-[13px] tracking-wide text-white">AURELIA <span style={{ color: GD }}>GLOBAL</span></b>
    <div className="flex items-center gap-4"><span>Visas</span><span>Study abroad</span><span>Destinations</span><span className="rounded-md px-3 py-1 font-semibold text-[#0B1B3A]" style={{ background: GD }}>Book consultation</span></div>
  </div>
);
function AuHome() {
  return (
    <Win bg="#0B1B3A">
      <AuNav />
      <div className="px-8 pt-8">
        <p className="text-[10px] font-semibold uppercase tracking-[.2em]" style={{ color: GD }}>Education · Travel · Visa</p>
        <p className="mt-2 max-w-[360px] font-display text-[27px] font-semibold leading-[1.08]">Your route to study and travel, explained clearly.</p>
        <p className="mt-3 max-w-[330px] text-[11px] leading-relaxed text-white/60">Guidance on education, travel and visa services, from first question to next step.</p>
        <div className="mt-4 flex gap-2"><Btn c={GD}>Book a consultation</Btn><Btn c={GD} ghost>Our services</Btn></div>
      </div>
      <div className="mt-7 grid grid-cols-3 gap-3 px-8">{['Study abroad', 'Travel services', 'Visa guidance'].map((t) => <div key={t} className="rounded-lg border bg-white/[.04] p-3 text-[10px]" style={{ borderColor: GD + '55' }}><b style={{ color: GD }}>{t}</b><div className="mt-2 space-y-1.5"><Bar w="w-full" /><Bar w="w-2/3" /></div></div>)}</div>
    </Win>
  );
}
function AuVisa() {
  return (
    <Win bg="#0B1B3A">
      <AuNav />
      <div className="px-8 pt-4"><p className="font-display text-xl font-semibold">Travel and visa services</p><p className="mt-1 text-[11px] text-white/60">Choose the kind of support you need.</p>
        <div className="mt-4 grid grid-cols-2 gap-3">{['Tourist visa support', 'Student visa support', 'Document checklist', 'Application review'].map((t) => <div key={t} className="rounded-lg border bg-white/[.04] p-3 text-[11px]" style={{ borderColor: GD + '55' }}><b>{t}</b><div className="mt-2 space-y-1.5"><Bar /><Bar w="w-3/4" /></div><p className="mt-2 text-[10px]" style={{ color: GD }}>Learn more →</p></div>)}</div>
      </div>
    </Win>
  );
}
function AuStudy() {
  return (
    <Win bg="#0B1B3A">
      <AuNav />
      <div className="grid grid-cols-[1.2fr_1fr] gap-5 px-8 pt-4">
        <div><p className="font-display text-xl font-semibold">Study abroad</p><p className="mt-1 text-[11px] text-white/60">A simple path from choosing a course to arriving on campus.</p>
          <div className="mt-4 space-y-3">{['Choose a course and country', 'Prepare documents', 'Apply to institutions', 'Visa and travel support'].map((s, i) => <div key={s} className="flex items-center gap-3 text-[11px]"><span className="grid h-5 w-5 place-items-center rounded-full text-[9px] font-bold text-[#0B1B3A]" style={{ background: GD }}>{i + 1}</span>{s}</div>)}</div></div>
        <div className="rounded-xl border bg-white/[.04] p-4 text-[10px]" style={{ borderColor: GD + '55' }}><b style={{ color: GD }}>Find your programme</b><div className="mt-3 space-y-2">{['Level of study', 'Field', 'Preferred country'].map((f) => <div key={f} className="rounded-md border border-white/15 px-2 py-1.5 text-white/50">{f}</div>)}</div><div className="mt-3"><Btn c={GD}>Start enquiry</Btn></div></div>
      </div>
    </Win>
  );
}
function AuDestinations() {
  return (
    <Win bg="#0B1B3A">
      <AuNav />
      <div className="px-8 pt-4"><p className="font-display text-xl font-semibold">Destinations</p><p className="mt-1 text-[11px] text-white/60">Travel and study information by country.</p>
        <div className="mt-4 grid grid-cols-3 gap-3">{['Destination one', 'Destination two', 'Destination three'].map((d, i) => <div key={d} className="overflow-hidden rounded-xl border border-white/10"><div className="h-20" style={{ background: `linear-gradient(135deg, #14305F, ${GD}${['55', '33', '77'][i]})` }} /><div className="bg-white/[.04] p-2.5 text-[10px]"><b>{d}</b><p className="mt-1 text-white/50">Sample entry</p><p className="mt-1.5" style={{ color: GD }}>View guide →</p></div></div>)}</div>
      </div>
    </Win>
  );
}
function AuContact() {
  return (
    <Win bg="#0B1B3A">
      <AuNav />
      <div className="grid grid-cols-[1fr_1.1fr] gap-6 px-8 pt-5">
        <div><p className="font-display text-xl font-semibold">Book a consultation</p><p className="mt-2 text-[11px] leading-relaxed text-white/60">Tell us what you are planning and we will suggest the next step.</p><div className="mt-4 space-y-2 text-[10px] text-white/60"><p>✉ Email</p><p>☎ Phone</p><p>⌖ Office</p></div></div>
        <div className="space-y-2 rounded-xl border bg-white/[.04] p-4 text-[10px]" style={{ borderColor: GD + '55' }}>{['Full name', 'Email address', 'I am interested in…'].map((f) => <div key={f} className="rounded-md border border-white/15 px-2 py-2 text-white/45">{f}</div>)}<div className="h-12 rounded-md border border-white/15 px-2 py-2 text-white/45">Message</div><Btn c={GD}>Request consultation</Btn></div>
      </div>
    </Win>
  );
}

/* ───────────── VOICEPILOT AI (accent #6EA8FF) ───────────── */
const VP = '#6EA8FF';
const VpSide = ({ active = 0 }: { active?: number }) => (
  <div className="space-y-1 border-r border-white/10 bg-[#0B0F16] p-3 text-[10px] text-white/60">
    <b className="mb-3 block font-display text-[12px] text-white">VoicePilot</b>
    {['Dashboard', 'Assistant', 'Conversations', 'Calls', 'Settings'].map((x, i) => <p key={x} className={`rounded-md px-2 py-1.5 ${i === active ? 'bg-[#6EA8FF]/15 text-[#6EA8FF]' : ''}`}>{x}</p>)}
  </div>
);
const wave = [8, 18, 30, 14, 36, 22, 10, 28, 16, 34, 12, 24, 8];
const Wave = ({ k = 1 }: { k?: number }) => <div className="flex items-center justify-center gap-1">{wave.map((h, i) => <i key={i} className="w-1 rounded-full" style={{ height: h * k, background: VP, opacity: 0.45 + (h % 5) / 10 }} />)}</div>;
function VpDashboard() {
  return (
    <Win bg="#0E1117">
      <div className="grid h-full grid-cols-[110px_1fr]"><VpSide />
        <div className="p-4">
          <div className="flex items-center justify-between"><p className="font-display text-base font-semibold">Dashboard</p><span className="flex items-center gap-1.5 text-[10px] text-white/60"><Dot c="#5A6478" />Assistant idle</span></div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-[10px]">{['Start listening', 'New conversation', 'Open settings'].map((a, i) => <div key={a} className={`rounded-lg border p-3 ${i === 0 ? 'border-[#6EA8FF]/60 bg-[#6EA8FF]/10' : 'border-white/10 bg-white/[.03]'}`}><i className="mb-2 block h-4 w-4 rounded-full" style={{ background: i === 0 ? VP : '#2A3344' }} />{a}</div>)}</div>
          <p className="mb-1.5 mt-4 text-[10px] font-semibold text-white/70">Recent sessions</p>
          <div className="space-y-1.5">{[0, 1, 2].map((i) => <div key={i} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[.03] px-3 py-2"><span className="flex items-center gap-2"><i className="h-5 w-5 rounded bg-white/10" /><Bar w="w-28" /></span><Bar w="w-8" c="bg-white/25" /></div>)}</div>
        </div>
      </div>
    </Win>
  );
}
function VpAssistant() {
  return (
    <Win bg="#0E1117">
      <div className="grid h-full grid-cols-[110px_1fr]"><VpSide active={1} />
        <div className="flex flex-col items-center justify-center gap-4 p-4">
          <div className="grid h-24 w-24 place-items-center rounded-full border border-[#6EA8FF]/50" style={{ background: 'radial-gradient(circle, #6EA8FF33, transparent 70%)', boxShadow: '0 0 40px #6EA8FF22' }}><Wave k={0.9} /></div>
          <b className="text-[13px]">Listening…</b>
          <div className="w-[70%] rounded-lg border border-white/10 bg-white/[.04] px-3 py-2 text-center text-[10px] text-white/50">Live transcript appears here</div>
          <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full text-[#0E1117]" style={{ background: VP }}>●</span><span className="rounded-full border border-white/20 px-3 py-1.5 text-[10px]">Stop</span></div>
        </div>
      </div>
    </Win>
  );
}
function VpConversation() {
  return (
    <Win bg="#0E1117">
      <div className="grid h-full grid-cols-[110px_1fr]"><VpSide active={2} />
        <div className="flex flex-col p-4 text-[10px]">
          <div className="flex-1 space-y-3">
            <div className="ml-auto w-[62%] rounded-xl rounded-br-sm bg-[#6EA8FF] p-2.5 text-[#0E1117]"><Bar w="w-full" c="bg-[#0E1117]/50" /><div className="mt-1.5"><Bar w="w-2/3" c="bg-[#0E1117]/50" /></div></div>
            <div className="w-[70%] rounded-xl rounded-bl-sm border border-white/10 bg-white/[.05] p-2.5"><p className="mb-1.5 text-[9px] text-[#6EA8FF]">Assistant</p><Bar w="w-full" /><div className="mt-1.5 space-y-1.5"><Bar w="w-5/6" /><Bar w="w-1/2" /></div></div>
            <div className="ml-auto w-[40%] rounded-xl rounded-br-sm bg-[#6EA8FF] p-2.5"><Bar w="w-full" c="bg-[#0E1117]/50" /></div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-3 py-2 text-white/40">Type or speak a message…<span className="ml-auto grid h-6 w-6 place-items-center rounded-full text-[#0E1117]" style={{ background: VP }}>●</span></div>
        </div>
      </div>
    </Win>
  );
}
function VpCall() {
  return (
    <Win bg="#0E1117">
      <div className="grid h-full grid-cols-[110px_1fr]"><VpSide active={3} />
        <div className="grid grid-cols-[1.2fr_1fr] gap-3 p-4 text-[10px]">
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[.03] p-4">
            <i className="h-14 w-14 rounded-full bg-white/15" /><b className="mt-2 text-[12px]">Sample contact</b><p className="text-white/50">Call in progress</p><div className="mt-3"><Wave k={0.6} /></div>
            <div className="mt-4 flex gap-2">{['Mute', 'Hold', 'Notes'].map((c) => <span key={c} className="rounded-full border border-white/20 px-3 py-1.5">{c}</span>)}<span className="rounded-full bg-[#E5484D] px-3 py-1.5 font-semibold">End</span></div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[.03] p-3"><b className="text-white/80">Live notes</b><div className="mt-2 space-y-1.5"><Bar w="w-full" /><Bar w="w-4/5" /><Bar w="w-3/5" /></div><p className="mt-3 text-white/40">Assistant suggestions appear here</p></div>
        </div>
      </div>
    </Win>
  );
}
function VpSettings() {
  return (
    <Win bg="#0E1117">
      <div className="grid h-full grid-cols-[110px_1fr]"><VpSide active={4} />
        <div className="space-y-3 p-4 text-[10px]">
          <p className="font-display text-base font-semibold">Voice settings</p>
          <div className="rounded-lg border border-white/10 bg-white/[.03] p-3"><b>Assistant voice</b><div className="mt-2 grid grid-cols-3 gap-2">{['Voice one', 'Voice two', 'Voice three'].map((v, i) => <span key={v} className={`rounded-md border px-2 py-1.5 text-center ${i === 0 ? 'border-[#6EA8FF] bg-[#6EA8FF]/10' : 'border-white/10'}`}>{v}</span>)}</div></div>
          <div className="rounded-lg border border-white/10 bg-white/[.03] p-3"><b>Microphone sensitivity</b><div className="mt-3 h-1.5 rounded-full bg-white/10"><i className="block h-1.5 w-3/5 rounded-full" style={{ background: VP }} /></div></div>
          {['Start listening with a shortcut', 'Show live transcript'].map((t, i) => <div key={t} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[.03] px-3 py-2.5">{t}<span className={`h-4 w-7 rounded-full p-0.5 ${i === 0 ? 'bg-[#6EA8FF]' : 'bg-white/20'}`}><i className={`block h-3 w-3 rounded-full bg-white ${i === 0 ? 'ml-3' : ''}`} /></span></div>)}
        </div>
      </div>
    </Win>
  );
}

/* ───────────── Registry ───────────── */
const screens: Record<string, () => React.JSX.Element> = {
  'checkscrow/landing': CkLanding, 'checkscrow/dashboard': CkDashboard, 'checkscrow/trade-room': CkTradeRoom, 'checkscrow/payment': CkPayment, 'checkscrow/mobile-trade': CkMobile,
  'jukwaa/feed': JkFeed, 'jukwaa/profile': JkProfile, 'jukwaa/create-post': JkCreate, 'jukwaa/communities': JkCommunities, 'jukwaa/mobile-feed': JkMobile,
  'aurelia-global/home': AuHome, 'aurelia-global/visa': AuVisa, 'aurelia-global/study': AuStudy, 'aurelia-global/destinations': AuDestinations, 'aurelia-global/consultation': AuContact,
  'voicepilot-ai/dashboard': VpDashboard, 'voicepilot-ai/assistant': VpAssistant, 'voicepilot-ai/conversation': VpConversation, 'voicepilot-ai/call-controls': VpCall, 'voicepilot-ai/settings': VpSettings,
};

/** Renders one concept screen scaled to fit its container. */
export function ConceptScreen({ slug, id, device, label }: { slug: string; id: string; device: 'desktop' | 'mobile'; label: string }) {
  const Screen = screens[`${slug}/${id}`];
  const d = device === 'mobile' ? PHONE : DESKTOP;
  return (
    <Scaled w={d.w} h={d.h} role="img" aria-label={label}>
      {Screen ? <Screen /> : null}
    </Scaled>
  );
}
