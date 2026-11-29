import { site } from '@/data/site';
import { GithubIcon } from './Icons';

export default function About() {
  return (
    <section id="about" className="section border-t border-line/60" aria-labelledby="about-title">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <h2 id="about-title" className="h2">More Than Code. I Build Solutions.</h2>
        <div className="space-y-5 text-lg leading-relaxed text-mist">
          <p>I&apos;m interested in software engineering, digital product development and interface design, and in using technology to solve practical business problems.</p>
          <p>I enjoy working across web development, mobile application development, UI/UX design and full-stack product development, so an idea can move from first sketch to a working product with one consistent point of view.</p>
          <p>Alongside client-ready web and mobile work, I&apos;m the founder or creator behind four of my own product projects: Checkscrow, Jukwaa, Aurelia Global and VoicePilot AI. They are all still in development, and the portfolio says so plainly.</p>
          <blockquote className="border-l-2 border-mint pl-5 text-white">
            I believe great digital products combine thoughtful design, reliable engineering and a clear understanding of the people who use them.
          </blockquote>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <GithubIcon className="h-4 w-4" /> View my GitHub profile<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
