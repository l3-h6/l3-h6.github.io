import type { Metadata, Viewport } from 'next';
import { AppProvider } from '@/app/provider';
import { siteConfig } from '@/config/site';
import '@/styles/globals.css';

export const viewport: Viewport = {
  themeColor: '#131315',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://pratikneupane.dev'),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  alternates: {
    canonical: 'https://pratikneupane.dev/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pratikneupane.dev/',
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1448,
        height: 1086,
        alt: `${siteConfig.name}`,
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['https://pratikneupane.dev/images/pratik.jpeg'],
    creator: siteConfig.author,
  },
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
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: 'any',
      },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  other: {
    thumbnail: 'https://pratikneupane.dev/images/pratik.jpeg',
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Pratik Neupane',
  url: 'https://pratikneupane.dev',
  image: 'https://pratikneupane.dev/images/pratik.jpeg',
  jobTitle: 'Senior Backend Engineer',
  sameAs: [
    'https://github.com/l3-h6',
    'https://www.linkedin.com/in/lordhendrix40',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-dark-bg text-dark-on-surface antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
