import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Public_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Enterprise Cybersecurity & Digital Solutions',
  description:
    'Corporate cybersecurity operations, penetration testing, threat intelligence, and custom web and software engineering solutions.',
  openGraph: {
    title: 'Enterprise Cybersecurity & Digital Solutions',
    description:
      'Corporate cybersecurity operations, penetration testing, threat intelligence, and custom web and software engineering solutions.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enterprise Cybersecurity & Digital Solutions',
    description:
      'Corporate cybersecurity operations, penetration testing, threat intelligence, and custom web and software engineering solutions.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${publicSans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-slate-50 text-slate-900 antialiased selection:bg-[#06BCCD]/20 selection:text-[#0F1D31]"
      >
        {children}
      </body>
    </html>
  );
}
