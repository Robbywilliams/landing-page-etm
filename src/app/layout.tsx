import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { siteConfig } from '@/config/site';
import SmoothScroll from '@/components/SmoothScroll';

const bricolage = localFont({
  src: './fonts/bricolage-grotesque-latin-var.woff2',
  variable: '--font-display',
  weight: '200 800',
  display: 'swap',
});

const dmSans = localFont({
  src: './fonts/dm-sans-latin-var.woff2',
  variable: '--font-sans',
  weight: '100 1000',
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
    icon: [
      {
        url: '/brand/favicon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/brand/favicon-dark.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/brand/favicon-light.png',
        media: '(prefers-color-scheme: light)',
      },
    ],
    shortcut: '/brand/favicon.svg',
    apple: '/brand/apple-touch-icon.png',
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
      className={`${bricolage.variable} ${dmSans.variable} ${plexMono.variable}`}
    >
      <body className="font-sans antialiased text-[#111111] bg-white selection:bg-[#6C3FF5]/20 selection:text-[#14102B]">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
