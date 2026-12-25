'use client';
import { site } from '@/data/site';
import { useLanguage } from '@/lib/i18n';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="section border-t border-line/60" aria-labelledby="about-title">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <h2 id="about-title" className="h2">{t('More Than Code. I Build Solutions.')}</h2>
        <div className="space-y-5 text-lg leading-relaxed text-mist">
          <p>{t("I'm a software developer and technology entrepreneur based in Istanbul, Türkiye. I'm drawn to software because it lets a practical idea become something many people can use, and I like to own that whole journey: the problem, the interface, the API and the database underneath.")}</p>
          <p>{t('Most of my engineering experience comes from building Checkscrow, an escrow platform for buyers and sellers in Nigeria. Its codebase includes a Node.js and Express API on PostgreSQL, authentication, a wallet with payment-provider integration, an escrow and dispute workflow, an admin area and an Android build with Capacitor. It is still in development, and this portfolio presents it that way.')}</p>
          <p>{t("Alongside it I'm working on Jukwaa, Aurelia Global and VoicePilot AI, each in a different space: community, business services and AI-assisted communication. I work like a founder: start from the problem, keep the first version small, and care about what keeps a system dependable as it grows, such as a clean split between client and API, role-based access, activity logging and sensible security defaults.")}</p>
          <blockquote className="border-l-2 border-accent pl-5 text-white">
            {t('I believe great digital products combine thoughtful design, reliable engineering and a clear understanding of the people who use them.')}
          </blockquote>
          <div className="flex flex-wrap gap-3">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><GithubIcon className="h-4 w-4" /> GitHub profile<span className="sr-only"> {t("(opens in a new tab)")}</span></a>
            {site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><LinkedinIcon className="h-4 w-4" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>}
          </div>
        </div>
      </div>
    </section>
  );
}
