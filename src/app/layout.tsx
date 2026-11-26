import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { siteConfig } from '@/config/site';
import SmoothScroll from '@/components/SmoothScroll';

const figtree = localFont({
  src: './fonts/figtree-latin-var.woff2',
  variable: '--font-figtree',
  display: 'swap',
});

const inter = localFont({
  src: './fonts/inter-latin-var.woff2',
  variable: '--font-inter',
  display: 'swap',
});

const interTight = localFont({
  src: './fonts/inter-tight-latin-var.woff2',
  variable: '--font-inter-tight',
  display: 'swap',
});

const arvo = localFont({
  src: [
    {
      path: './fonts/arvo-latin-400.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/arvo-latin-700.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-arvo',
  display: 'swap',
});

const plexMono = localFont({
  src: [
    {
      path: './fonts/ibm-plex-mono-latin-400.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/ibm-plex-mono-latin-500.woff2',
      weight: '500',
      style: 'normal',
    },
  ],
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
  themeColor: '#FFFFFF',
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
      className={`${figtree.variable} ${inter.variable} ${interTight.variable} ${arvo.variable} ${plexMono.variable}`}
    >
      <body className="font-inter antialiased text-[#111111] bg-white selection:bg-[#66E279]/35 selection:text-[#111111]">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
