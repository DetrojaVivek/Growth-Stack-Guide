import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import GoogleTagManager from '@/components/GoogleTagManager';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FCFAF4',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://growthstackguide.com'),
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  title: {
    default: 'Growth Stack Guide — AI Tools, Open Source, Agents & Workflows',
    template: '%s | Growth Stack Guide',
  },
  description:
    'Global, hype-free coverage of newly launched AI tools, free utilities, open-source AI & GitHub repos, AI agents, Claude Code workflows, automation, and future tech demos.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
    other: {
      'p:domain_verify': '45f8a4001b44ef59618dfd8523bb46a0',
    },
  },
  icons: {
    icon: [
      { url: '/images/brand/favicon.ico', sizes: 'any' },
      { url: '/images/brand/favicon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/images/brand/favicon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'Growth Stack Guide — AI Tools, Open Source, Agents & Workflows',
    description:
      'Independent reviews of newly launched AI tools, free utilities, open-source GitHub repos, AI agents, Claude Code workflows, and practical automation for global builders.',
    url: 'https://growthstackguide.com',
    siteName: 'Growth Stack Guide',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Growth Stack Guide — AI Tools, Open Source, Agents & Workflows',
    description:
      'Independent reviews of newly launched AI tools, free utilities, open-source GitHub repos, AI agents, Claude Code workflows, and practical automation for global builders.',
  },
};

const siteStructuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Growth Stack Guide',
    url: 'https://growthstackguide.com/',
    logo: 'https://growthstackguide.com/images/brand/logo.png',
    description:
      'Independent guide to newly launched AI tools, free utilities, open-source AI projects, GitHub repositories, AI agents, Claude Code workflows, and creator automation.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Growth Stack Guide',
    url: 'https://growthstackguide.com/',
    inLanguage: 'en',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://growthstackguide.com/search/?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[var(--bg-main)] text-[var(--text-dark)] antialiased font-sans flex flex-col">
        {/* Google Tag Manager */}
        <GoogleTagManager />

        {/* Google Analytics 4 Script */}
        <GoogleAnalytics />

        {/* Sitewide Organization & WebSite Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteStructuredData) }}
        />

        {/* Accessible Skip to Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#11152F] focus:text-[#FFFFFF] focus:font-semibold focus:rounded-md focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>

        {/* Universal Shell Structure */}
        <div className="flex-1 flex flex-col w-full min-h-screen min-w-0 overflow-x-clip">
          <Header />
          <main id="main-content" className="flex-1 w-full min-w-0">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
