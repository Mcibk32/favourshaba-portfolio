'use client';
import { useState } from 'react';
import Script from 'next/script';
import { Mail, Send } from 'lucide-react';
import { site } from '@/data/site';
import { GithubIcon, LinkedinIcon } from './Icons';

declare global { interface Window { turnstile?: { reset: () => void } } }

const types = ['Website', 'Web application', 'Mobile application', 'UI/UX design', 'Admin dashboard', 'Improvement or maintenance', 'Full-time or remote role', 'Something else'];
const field = 'mt-1.5 w-full rounded-xl border border-line bg-ink px-4 py-3 text-white placeholder:text-mist/60 focus:border-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-mint/40';

// Public keys, supplied as build variables (see .env.example). Without them the form falls back to opening the visitor's email app.
const FORM_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';
const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '';

type State = 'idle' | 'sending' | 'sent' | 'mail' | 'error' | 'check';

export default function Contact() {
  const [state, setState] = useState<State>('idle');
  const hosted = FORM_KEY.length > 0;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    if (d.get('botcheck')) return; // honeypot: real visitors never fill this in
    const name = String(d.get('name') ?? ''), email = String(d.get('email') ?? ''), type = String(d.get('type') ?? ''), message = String(d.get('message') ?? '');

    if (!hosted) {
      const body = `Hi Favour,\n\n${message}\n\nProject type: ${type}\nName: ${name}\nReply to: ${email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry: ${type}`)}&body=${encodeURIComponent(body)}`;
      setState('mail');
      return;
    }
    const token = String(d.get('cf-turnstile-response') ?? '');
    if (TURNSTILE_KEY && !token) { setState('check'); return; }

    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_KEY, subject: `Portfolio enquiry: ${type}`, from_name: name, name, email,
          project_type: type, message, botcheck: '', ...(token ? { 'cf-turnstile-response': token } : {}),
        }),
      });
      const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (res.ok && json?.success) { form.reset(); window.turnstile?.reset(); setState('sent'); }
      else setState('error');
    } catch { setState('error'); }
  }

  const status: Record<State, string> = {
    idle: hosted ? 'Your message is sent straight to my inbox. I will reply by email.' : 'This form opens your email app with your message filled in. Nothing is sent until you press send there.',
    sending: 'Sending your message…',
    sent: 'Thank you. Your message has been sent and I will reply by email.',
    mail: 'Your email app should open with the message ready to send. If nothing opens, email me directly at the address shown.',
    error: `Sorry, your message could not be sent. Please try again, or email me directly at ${site.email}.`,
    check: 'Please complete the security check before sending.',
  };

  return (
    <section id="contact" className="section border-t border-line/60" aria-labelledby="contact-title">
      <div className="container-x grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 id="contact-title" className="h2">Have an Idea? Let&apos;s Build Something Great.</h2>
          <p className="lead">Whether you&apos;re starting a new project, improving an existing product or looking for a developer to join your team, I&apos;d be happy to discuss the opportunity.</p>
          <p className="mt-6 text-mist">Based in {site.location}.{site.showAvailability ? ` ${site.availabilityText}.` : ''}</p>
          <ul className="mt-6 space-y-3 text-mist">
            {site.email && <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 hover:text-mint"><Mail size={18} aria-hidden />{site.email}</a></li>}
            <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-mint"><GithubIcon className="h-[18px] w-[18px]" />GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
            {site.linkedin && <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-mint"><LinkedinIcon className="h-[18px] w-[18px]" />LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>}
          </ul>
        </div>
        <form onSubmit={onSubmit} className="card space-y-5 p-6 sm:p-8" aria-label="Project enquiry form">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm">Name<input name="name" required autoComplete="name" className={field} placeholder="Your name" /></label>
            <label className="block text-sm">Email<input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" /></label>
          </div>
          <label className="block text-sm">What do you need?
            <select name="type" required defaultValue="" className={field}><option value="" disabled>Select a project type</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <label className="block text-sm">Project details<textarea name="message" required rows={5} className={field} placeholder="Tell me about your goals, timeline and anything else that helps." /></label>
          {/* Honeypot: hidden from people and screen readers; bots tend to fill it. */}
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          {hosted && TURNSTILE_KEY && (
            <>
              <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
              <div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-theme="dark" />
            </>
          )}
          <button type="submit" disabled={state === 'sending'} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"><Send size={16} aria-hidden />{hosted ? (state === 'sending' ? 'Sending…' : 'Send message') : 'Open email to send'}</button>
          <p className={`text-sm ${state === 'error' || state === 'check' ? 'text-[#FF8A8A]' : state === 'sent' ? 'text-mint' : 'text-mist'}`} role="status" aria-live="polite">{status[state]}</p>
        </form>
      </div>
    </section>
  );
}
