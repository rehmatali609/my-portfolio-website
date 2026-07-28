import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Rehmat Ali | Computer Engineer & AI Researcher',
  description:
    'Personal portfolio of Rehmat Ali, Computer Engineering Undergraduate at GIKI. Specializing in RISC-V binary code analysis, low-level firmware, AI/ML, and full-stack software development.',
  keywords: [
    'Rehmat Ali',
    'Computer Engineering',
    'GIKI',
    'RISC-V',
    'Binary Code Analysis',
    'Formal Verification',
    'Full Stack Engineer',
    'Hackathon Winner',
  ],
  authors: [{ name: 'Rehmat Ali' }],
  openGraph: {
    title: 'Rehmat Ali | Computer Engineering Undergraduate @ GIKI',
    description:
      'Building across software, embedded systems & AI. 3x Hackathon Winner and Undergraduate Researcher.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Rehmat Ali Portfolio',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <body className="font-sans antialiased bg-neutral-950 text-neutral-100">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
