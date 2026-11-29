'use client';
import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { site } from '@/data/site';
import { GithubIcon, LinkedinIcon } from './Icons';

const types = ['Website', 'Web application', 'Mobile application', 'UI/UX design', 'Admin dashboard', 'Improvement or maintenance', 'Full-time or remote role', 'Something else'];
const field = 'mt-1.5 w-full rounded-xl border border-line bg-ink px-4 py-3 text-white placeholder:text-mist/60 focus:border-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-mint/40';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const ready = site.email.trim().length > 0;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ready) return;
    const d = new FormData(e.currentTarget);
    const body = `Hi Favour,\n\n${d.get('message')}\n\nProject type: ${d.get('type')}\nName: ${d.get('name')}\nReply to: ${d.get('email')}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry: ${d.get('type')}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="section border-t border-line/60" aria-labelledby="contact-title">
      <div className="container-x grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 id="contact-title" className="h2">Have an Idea? Let&apos;s Build Something Great.</h2>
          <p className="lead">Whether you&apos;re starting a new project, improving an existing product or looking for a developer to join your team, I&apos;d be happy to discuss the opportunity.</p>
          <p className="mt-6 text-mist">Based in {site.location}.{site.showAvailability ? ` ${site.availabilityText}.` : ''}</p>
          <ul className="mt-6 space-y-3 text-mist">
            {ready && <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 hover:text-mint"><Mail size={18} aria-hidden />{site.email}</a></li>}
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
          <button type="submit" disabled={!ready} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"><Send size={16} aria-hidden />Open email to send</button>
          <p className="text-sm text-mist" role="status">
            {!ready ? (process.env.NODE_ENV === 'development' ? 'Developer note: set `email` in data/site.ts to enable this form.' : 'Direct messages are not available yet. Please reach out through GitHub.') : sent ? 'Your email app should open with the message ready to send. If nothing opens, email me directly at the address shown.' : 'This form opens your email app with your message filled in. Nothing is sent until you press send there.'}
          </p>
        </form>
      </div>
    </section>
  );
}
