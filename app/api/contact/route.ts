import { NextResponse } from 'next/server';
import { validateContact, type ContactInput } from '@/lib/contact';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** In-memory limiter: fine for one Railway instance. 5 messages per IP per hour. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000, MAX_HITS = 5;
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) { hits.set(ip, recent); return true; }
  recent.push(now); hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return false;
}

const clean = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();
const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';

  const allowed = process.env.ALLOWED_ORIGINS?.split(',').map((o) => o.trim()).filter(Boolean);
  const origin = req.headers.get('origin');
  if (allowed?.length && origin && !allowed.includes(origin)) return json({ error: 'forbidden' }, 403);

  if (Number(req.headers.get('content-length') ?? 0) > 20_000) return json({ error: 'too_large' }, 413);
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: 'invalid' }, 400); }
  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string) : '');

  // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
  if (str('website')) return json({ ok: true });
  // Humans need more than a few seconds to write a message.
  const started = Number(body.startedAt);
  const age = Date.now() - started;
  if (!Number.isFinite(started) || age < 3000 || age > 6 * 60 * 60 * 1000) return json({ error: 'too_fast' }, 400);

  const input: ContactInput = { name: str('name'), email: str('email'), subject: str('subject'), message: str('message') };
  const errors = validateContact(input);
  if (Object.keys(errors).length) return json({ error: 'validation', fields: errors }, 422);

  if (limited(ip)) return json({ error: 'rate_limited' }, 429);

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (secret) {
    const token = str('turnstileToken');
    if (!token) return json({ error: 'captcha' }, 400);
    try {
      const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      });
      const data = (await r.json()) as { success?: boolean };
      if (!data.success) return json({ error: 'captcha' }, 400);
    } catch { return json({ error: 'captcha' }, 502); }
  }

  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !to || !from) return json({ error: 'not_configured' }, 503);

  try {
    const res = await fetch(process.env.RESEND_API_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: [to], reply_to: input.email.trim(),
        subject: `[Portfolio] ${clean(input.subject)}`,
        text: `New enquiry from your portfolio\n\nName: ${clean(input.name)}\nEmail: ${input.email.trim()}\nSubject: ${clean(input.subject)}\n\n${input.message.trim()}\n`,
      }),
    });
    if (!res.ok) { console.error('Email provider error', res.status); return json({ error: 'send_failed' }, 502); }
  } catch (err) {
    console.error('Email provider unreachable', err instanceof Error ? err.message : err);
    return json({ error: 'send_failed' }, 502);
  }
  return json({ ok: true });
}

export function GET() { return json({ error: 'method_not_allowed' }, 405); }
