import type { Metadata, Viewport } from 'next';
import './globals.css';
import { site } from '@/data/site';
import { LanguageProvider } from '@/lib/i18n';

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: site.seoTitle,
  description: site.seoDescription,
  alternates: { canonical: '/', languages: { en: '/', tr: '/tr/' } },
  authors: [{ name: site.name, url: site.domain }],
  openGraph: {
    type: 'website', url: site.domain, siteName: site.name, title: site.seoTitle, description: site.seoDescription,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name} — ${site.title}` }],
  },
  twitter: { card: 'summary_large_image', title: site.seoTitle, description: site.seoDescription, images: ['/og.png'] },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: '#0A101F' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person', '@id': `${site.domain}/#person`, name: site.name, url: site.domain,
        jobTitle: 'Software Developer and Technology Entrepreneur',
        image: `${site.domain}/images/favour-800.webp`,
        knowsAbout: ['Software development', 'Web application development', 'React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Escrow and payment systems'],
        address: { '@type': 'PostalAddress', addressLocality: 'Istanbul', addressCountry: 'TR' },
        sameAs: [site.github, site.linkedin].filter(Boolean),
        ...(site.email ? { email: site.email } : {}),
      },
      { '@type': 'WebSite', '@id': `${site.domain}/#website`, url: site.domain, name: `${site.name} — Portfolio`, inLanguage: ['en', 'tr'], publisher: { '@id': `${site.domain}/#person` } },
    ],
  };
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only z-[60] rounded-lg bg-accent px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <LanguageProvider>{children}</LanguageProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
