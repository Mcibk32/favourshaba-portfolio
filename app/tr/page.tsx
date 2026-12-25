import type { Metadata } from 'next';
import Home from '../page';

export const metadata: Metadata = {
  title: 'Favour Shaba | Yazılım Geliştirici ve Dijital Ürün Geliştirici',
  description: 'React, Next.js, TypeScript, Node.js ve PostgreSQL ile web uygulamaları ve dijital ürünler geliştiren yazılım geliştiricisi ve teknoloji girişimcisi.',
  alternates: { canonical: '/tr/', languages: { en: '/', tr: '/tr/' } },
  openGraph: {
    type: 'website',
    url: 'https://www.favourshaba.dev/tr/',
    siteName: 'Favour Shaba',
    title: 'Favour Shaba | Yazılım Geliştirici ve Dijital Ürün Geliştirici',
    description: 'React, Next.js, TypeScript, Node.js ve PostgreSQL ile web uygulamaları ve dijital ürünler geliştiren yazılım geliştiricisi ve teknoloji girişimcisi.',
    locale: 'tr_TR',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Favour Shaba portfolyo' }],
  },
  twitter: { card: 'summary_large_image', title: 'Favour Shaba | Yazılım Geliştirici ve Dijital Ürün Geliştirici', images: ['/og.png'] },
};

export default function TurkishHome() { return <Home />; }
