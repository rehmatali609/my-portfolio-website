import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { PERSONAL_INFO } from '@/lib/data';
import { themeInitScript } from '@/lib/theme';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-display', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const title = 'Rehmat Ali — Computer Engineering, GIK Institute';
const description =
  'Rehmat Ali is a computer engineering undergraduate at GIK Institute working on embedded systems security, binary code analysis and RISC-V firmware verification, with projects in machine learning, cloud and signal processing.';

export const metadata: Metadata = {
  metadataBase: new URL(PERSONAL_INFO.siteUrl),
  title,
  description,
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.siteUrl }],
  keywords: [
    'Rehmat Ali',
    'Computer Engineering',
    'GIK Institute',
    'Embedded systems security',
    'Binary code analysis',
    'Formal verification',
    'RISC-V',
    'Machine learning',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: PERSONAL_INFO.name,
    type: 'profile',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0e0f10' },
    { media: '(prefers-color-scheme: light)', color: '#f7f6f2' },
  ],
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PERSONAL_INFO.name,
  url: PERSONAL_INFO.siteUrl,
  image: `${PERSONAL_INFO.siteUrl}/profile.jpg`,
  jobTitle: 'Computer Engineering undergraduate and researcher',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Ghulam Ishaq Khan Institute of Engineering Sciences and Technology' },
  sameAs: [PERSONAL_INFO.github, PERSONAL_INFO.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </body>
    </html>
  );
}
