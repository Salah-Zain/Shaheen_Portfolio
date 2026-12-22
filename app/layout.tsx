import type { Metadata, Viewport } from 'next';
import { Poppins, Instrument_Serif } from 'next/font/google';
import './globals.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800', '900'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  title: 'Shaheen KP | Founder of ZLAQA AI',
  description: 'Mohammed Shaheen KP, Founder of ZLAQA AI. Speaker, community builder and builder from Kozhikode, Kerala. Let every voice be heard.',
  openGraph: {
    title: 'Shaheen KP | Founder of ZLAQA AI',
    description: 'I stammer. For years, it decided which rooms I walked into. Now I walk in and pick up the mic.',
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#0A2214', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
