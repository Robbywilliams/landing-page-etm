import type { Metadata, Viewport } from 'next';
import { Figtree, Arvo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/config/site';
import SmoothScroll from '@/components/SmoothScroll';

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-figtree',
  display: 'swap',
});

const arvo = Arvo({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-arvo',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: '/brand/etm-symbol-white.png',
    apple: '/brand/etm-symbol-white.png',
  },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'id_ID',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#150F33',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${figtree.variable} ${arvo.variable} ${plexMono.variable}`}
    >
      <body className="font-sans antialiased text-ink bg-bg selection:bg-brand selection:text-white">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
