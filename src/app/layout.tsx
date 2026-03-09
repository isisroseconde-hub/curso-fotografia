import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Header from '@/components/layout/Header';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://curso-fotografia.vercel.app'),
  title: 'Curso de Fotografia — Domine a Arte',
  description: 'Aprenda técnicas profissionais de composição, iluminação e edição com quem vive de fotografia há mais de 15 anos.',
  keywords: ['curso fotografia', 'fotografia online', 'aprender fotografia', 'curso de fotografia profissional'],
  openGraph: {
    title: 'Curso de Fotografia — Domine a Arte',
    description: 'Aprenda técnicas profissionais de composição, iluminação e edição.',
    images: ['/images/og-image.jpg'],
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Curso de Fotografia — Domine a Arte',
    description: 'Aprenda técnicas profissionais de composição, iluminação e edição.',
    images: ['/images/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Curso de Fotografia — Domine a Arte',
    description: 'Aprenda técnicas profissionais de composição, iluminação e edição.',
    provider: {
      '@type': 'Organization',
      name: 'Curso de Fotografia',
    },
  };

  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-brand-black text-brand-white font-inter antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
