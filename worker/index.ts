/**
 * Cloudflare Worker entry. Serves the static Next.js export (./out) and handles the contact form API.
 * - POST /api/contact/  -> validated, spam-checked, sent through Resend. Keys stay in Worker secrets.
 * - bare domain          -> 301 to the canonical www host (one indexable version of the site).
 * - everything else      -> static assets.
 */
import { validateContact, type ContactInput } from '../lib/contact';
import { site } from '../data/site';

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
  ALLOWED_ORIGINS?: string;
  RESEND_API_URL?: string;
}

const CANONICAL_HOST = new URL(site.domain).hostname;
const APEX_HOST = CANONICAL_HOST.replace(/^www\./, '');

/** Best-effort limiter (per Worker instance). Add a Cloudflare rate-limiting rule for hard limits. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_HITS = 5;
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) { hits.set(ip, recent); return true; }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 2000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return false;
}

const clean = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();
const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

async function handleContact(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';

  const allowed = env.ALLOWED_ORIGINS?.split(',').map((o) => o.trim()).filter(Boolean);
  const origin = request.headers.get('origin');
  if (allowed?.length && origin && !allowed.includes(origin)) return json({ error: 'forbidden' }, 403);

  if (Number(request.headers.get('content-length') ?? 0) > 20_000) return json({ error: 'too_large' }, 413);
  let body: Record<string, unknown>;
  try { body = (await request.json()) as Record<string, unknown>; } catch { return json({ error: 'invalid' }, 400); }
  if (!body || typeof body !== 'object') return json({ error: 'invalid' }, 400);
  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string) : '');

  // Honeypot: people never see this field. Pretend success so bots learn nothing.
  if (str('website')) return json({ ok: true });
  // A human needs more than a few seconds to write a message.
  const started = Number(body.startedAt);
  const age = Date.now() - started;
  if (!Number.isFinite(started) || age < 3000 || age > 6 * 60 * 60 * 1000) return json({ error: 'too_fast' }, 400);

  const input: ContactInput = { name: str('name'), email: str('email'), subject: str('subject'), message: str('message') };
  const errors = validateContact(input);
  if (Object.keys(errors).length) return json({ error: 'validation', fields: errors }, 422);

  if (limited(ip)) return json({ error: 'rate_limited' }, 429);

  if (env.TURNSTILE_SECRET_KEY) {
    const token = str('turnstileToken');
    if (!token) return json({ error: 'captcha' }, 400);
    try {
      const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
      });
      const data = (await r.json()) as { success?: boolean };
      if (!data.success) return json({ error: 'captcha' }, 400);
    } catch { return json({ error: 'captcha' }, 502); }
  }

  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = env;
  if (!key || !to || !from) return json({ error: 'not_configured' }, 503);

  try {
    const res = await fetch(env.RESEND_API_URL || 'https://api.resend.com/emails', {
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
    console.error('Email provider unreachable', err instanceof Error ? err.message : String(err));
    return json({ error: 'send_failed' }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.hostname === APEX_HOST) {
      url.hostname = CANONICAL_HOST;
      url.protocol = 'https:';
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/api/contact' || url.pathname === '/api/contact/') return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
