'use client';
import { useEffect, useRef, useState } from 'react';
import { Mail, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { site } from '@/data/site';
import { useLanguage } from '@/lib/i18n';
import { validateContact, type ContactErrors, type ContactInput } from '@/lib/contact';
import { GithubIcon, LinkedinIcon } from './Icons';

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';
const field = 'mt-1.5 w-full rounded-xl border bg-ink px-4 py-3 text-white placeholder:text-mist/60 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40';
type Status = 'idle' | 'loading' | 'success' | 'error';
const empty: ContactInput = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const { t } = useLanguage();
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [notice, setNotice] = useState('');
  const started = useRef(Date.now());

  useEffect(() => {
    if (!TURNSTILE_KEY || document.getElementById('cf-turnstile-script')) return;
    const s = document.createElement('script');
    s.id = 'cf-turnstile-script'; s.async = true; s.defer = true;
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    document.head.appendChild(s);
  }, []);

  const focusFirst = (found: ContactErrors) => {
    const first = (['name', 'email', 'subject', 'message'] as const).find((k) => found[k]);
    if (first) document.getElementById(`c-${first}`)?.focus();
  };

  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'loading') return;
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus('idle'); setNotice('');
      focusFirst(found);
      return;
    }
    setStatus('loading'); setNotice('');
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: fd.get('website') ?? '', startedAt: started.current, turnstileToken: fd.get('cf-turnstile-response') ?? '' }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setStatus('success'); setValues(empty); return; }
      if (res.status === 422 && data.fields) { setErrors(data.fields); setStatus('idle'); focusFirst(data.fields); return; }
      const msg: Record<string, string> = {
        rate_limited: t('You have sent several messages recently. Please try again later.'),
        too_fast: t('That was very quick. Please check your message and try again.'),
        captcha: t('The spam check did not pass. Please try again.'),
        not_configured: t('The contact form is not available right now.'),
      };
      setNotice(msg[data.error] ?? t('Something went wrong sending your message. Please try again.'));
      setStatus('error');
      (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
    } catch {
      setNotice(t('Could not reach the server. Check your connection and try again.'));
      setStatus('error');
    }
  }

  const err = (k: keyof ContactInput) => errors[k];
  const common = (k: keyof ContactInput) => ({
    name: k, value: values[k], onChange: set(k), 'aria-invalid': err(k) ? true : undefined,
    'aria-describedby': err(k) ? `${k}-error` : undefined, className: `${field} ${err(k) ? 'border-red-400' : 'border-line'}`,
  });
  const fieldError = (k: keyof ContactInput) => err(k) ? <p id={`${k}-error`} className="mt-1.5 text-sm text-red-300">{t(err(k) ?? '')}</p> : null;

  return (
    <section id="contact" className="section border-t border-line/60" aria-labelledby="contact-title">
      <div className="container-x grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 id="contact-title" className="h2">{t("Have an Idea? Let's Build Something Great.")}</h2>
          <p className="lead">{t("Whether you're starting a new project, improving an existing product or looking for a developer to join your team, I'd be happy to discuss the opportunity.")}</p>
          <ul className="mt-8 space-y-3 text-mist">
            {site.email && <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 hover:text-accent"><Mail size={18} aria-hidden />{site.email}</a></li>}
            <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-accent"><GithubIcon className="h-[18px] w-[18px]" />GitHub<span className="sr-only"> {t("(opens in a new tab)")}</span></a></li>
            {site.linkedin && <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-accent"><LinkedinIcon className="h-[18px] w-[18px]" />LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>}
          </ul>
        </div>
        <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8" aria-label={t('Contact form')}>
          {status === 'success' ? (
            <div role="status" className="py-8 text-center">
              <CheckCircle2 className="mx-auto text-accent" size={40} aria-hidden />
              <h3 className="mt-4 font-display text-2xl font-semibold">{t('Message sent')}</h3>
              <p className="mx-auto mt-2 max-w-sm text-mist">{t("Thank you. I'll reply to the email address you provided as soon as I can.")}</p>
              <button type="button" className="btn btn-ghost mt-6" onClick={() => { setStatus('idle'); started.current = Date.now(); }}>{t('Send another message')}</button>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="c-name" className="block text-sm">{t('Name')}</label><input id="c-name" autoComplete="name" required placeholder={t('Your name')} {...common('name')} />{fieldError('name')}</div>
                <div><label htmlFor="c-email" className="block text-sm">{t('Email')}</label><input id="c-email" type="email" autoComplete="email" required placeholder={t('you@company.com')} {...common('email')} />{fieldError('email')}</div>
              </div>
              <div><label htmlFor="c-subject" className="block text-sm">{t('Subject')}</label><input id="c-subject" required placeholder={t('What is this about?')} {...common('subject')} />{fieldError('subject')}</div>
              <div><label htmlFor="c-message" className="block text-sm">{t('Message')}</label><textarea id="c-message" rows={6} required placeholder={t('Tell me about your goals, timeline and anything else that helps.')} {...common('message')} />{fieldError('message')}</div>
              {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
              <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
                <label>{t('Leave this empty')}<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              {TURNSTILE_KEY && <div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-theme="dark" />}
              <button type="submit" disabled={status === 'loading'} className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-70">
                {status === 'loading' ? <><Loader2 size={16} className="animate-spin" aria-hidden />{t('Sending…')}</> : <><Send size={16} aria-hidden />{t('Send message')}</>}
              </button>
              <div role="alert" aria-live="assertive">
                {status === 'error' && <p className="flex items-start gap-2 rounded-xl border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-200"><AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden /><span>{notice}{site.email && <> {t('You can also email me at ')}<a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</>}</span></p>}
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
