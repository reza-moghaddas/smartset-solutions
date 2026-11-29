import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { DM_Sans, JetBrains_Mono, Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Smart Set Solutions — Intelligent Automation & Tech Integration',
  description:
    'Smart Set Solutions designs and deploys connected automation frameworks, Zero-Trust security, enterprise networks, and smart living ecosystems for businesses, homes, and individuals.',
  openGraph: {
    title: 'Smart Set Solutions — Intelligent Automation & Tech Integration',
    description:
      'Connected automation frameworks for commercial spaces, residential ecosystems, and personal wellness technology — remote and on-site integration globally.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${outfit.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#FAFAFA] text-[#111318] antialiased flex flex-col min-h-screen selection:bg-[#1A73E8]/15 selection:text-[#111318]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
