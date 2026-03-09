import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/ui/Navbar';
import CustomCursor from '@/components/ui/CustomCursor';
import ScrollProgress from '@/components/ui/ScrollProgress';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'MOSAB Zerrad - Software Engineer',
  description: 'Portfolio of MOSAB Zerrad, a Software Engineering student at ESISA. Building intelligent systems and crafting digital experiences.',
  keywords: ['software engineer', 'web developer', 'full stack', 'portfolio', 'MOSAB Zerrad'],
  authors: [{ name: 'MOSAB Zerrad' }],
  creator: 'MOSAB Zerrad',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mosabzerrad.com',
    title: 'MOSAB Zerrad - Software Engineer',
    description: 'Portfolio of MOSAB Zerrad, a Software Engineering student at ESISA.',
    siteName: 'MOSAB Zerrad Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MOSAB Zerrad - Software Engineer',
    description: 'Portfolio of MOSAB Zerrad, a Software Engineering student at ESISA.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} bg-dark-950 text-white antialiased`}
      >
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <main className="relative">{children}</main>
      </body>
    </html>
  );
}
