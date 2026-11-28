/** Original, clearly-labelled concept mockups. Pure markup — no images to load, no layout shift. */
const Bar = ({ w = 'w-full', c = 'bg-line' }: { w?: string; c?: string }) => <div className={`h-2 rounded ${w} ${c}`} />;

export function EscrowMock() {
  return (
    <div className="space-y-2.5 p-4">
      <div className="flex items-center justify-between"><Bar w="w-20" c="bg-mist/40" /><div className="h-5 w-14 rounded-full bg-mint/20" /></div>
      <div className="rounded-xl border border-line bg-ink p-3">
        <Bar w="w-1/3" c="bg-mist/40" /><div className="mt-2 h-4 w-2/5 rounded bg-white/90" />
        <div className="mt-3 flex items-center gap-1.5">{[1, 1, 1, 0].map((d, i) => (<span key={i} className="flex flex-1 items-center gap-1.5"><i className={`h-3 w-3 shrink-0 rounded-full ${d ? 'bg-mint' : 'border border-line'}`} /><i className={`h-0.5 flex-1 ${d && i < 2 ? 'bg-mint' : 'bg-line'}`} /></span>))}</div>
      </div>
      <div className="grid grid-cols-2 gap-2"><div className="h-9 rounded-lg bg-mint" /><div className="h-9 rounded-lg border border-line" /></div>
    </div>
  );
}
export function SocialMock() {
  return (
    <div className="space-y-2 p-4 pt-10">
      {[0, 1].map((i) => (
        <div key={i} className="rounded-xl border border-line bg-ink px-3 py-2.5">
          <div className="flex items-center gap-2"><i className="h-5 w-5 rounded-full bg-raise" /><Bar w="w-24" c="bg-mist/40" /></div>
          <div className="mt-2 space-y-1.5"><Bar /><Bar w="w-4/5" /></div>
        </div>
      ))}
    </div>
  );
}
export function ConsultMock() {
  return (
    <div className="p-4">
      <div className="rounded-xl border border-line bg-ink p-4">
        <div className="h-4 w-3/4 rounded bg-white/90" /><div className="mt-1.5 h-4 w-1/2 rounded bg-white/90" />
        <div className="mt-3 h-6 w-24 rounded-lg bg-mint" />
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-2">{['Education', 'Travel', 'Visa'].map((t) => <div key={t} className="rounded-lg border border-line bg-ink p-2 text-center text-[10px] text-mist">{t}</div>)}</div>
    </div>
  );
}
export function VoiceMock() {
  const h = [10, 22, 34, 18, 40, 26, 14, 32, 20, 12];
  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <div className="flex h-24 w-full items-center justify-center gap-1.5 rounded-xl border border-line bg-ink">
        {h.map((x, i) => <i key={i} className="w-1.5 rounded-full bg-mint" style={{ height: x * 1.6, opacity: 0.5 + (x % 5) / 10 }} />)}
      </div>
      <Bar w="w-2/3" c="bg-mist/40" /><Bar w="w-1/2" />
    </div>
  );
}
export const mocks: Record<string, () => React.JSX.Element> = {
  checkscrow: EscrowMock, jukwaa: SocialMock, 'aurelia-global': ConsultMock, 'voicepilot-ai': VoiceMock,
};
