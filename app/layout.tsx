import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: 'Shaheen KP | Founder of ZLAQA AI',
  description: 'Mohammed Shaheen KP, Founder of ZLAQA AI. Entrepreneur, speaker and community builder from Kozhikode, Kerala. Let every voice be heard.',
  openGraph: {
    title: 'Shaheen KP | Founder of ZLAQA AI',
    description: 'I stammer. For years, it decided which rooms I walked into. Now I walk in and pick up the mic.',
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#0d0d0d', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}


