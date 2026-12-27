import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import './globals.css';
import { frnge, siteMetadata } from '@/lib/config';
import { DesktopBootRegistration } from '@/components/welcome/DesktopBoot';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteMetadata.title,
  description: siteMetadata.description,
  url: siteMetadata.url,
  jobTitle: ['Producer', 'DJ'],
  memberOf: {
    '@type': 'Organization',
    name: 'Chamber Collective'
  },
  sameAs: [frnge.links.spotify, frnge.links.bandcamp, frnge.links.soundcloud, frnge.links.instagram, frnge.links.tiktok]
};

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  icons: { icon: { url: '/brand/chamberos/favicon.svg', type: 'image/svg+xml', sizes: 'any' } },
  metadataBase: new URL(siteMetadata.url),
  openGraph: {
    type: 'website',
    url: siteMetadata.url,
    siteName: siteMetadata.title,
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [{ url: '/frnge-share.png', width: 1200, height: 630, alt: 'FRNGE welcome window with the artwork for ALSO, the latest release.' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [{ url: '/frnge-share.png', alt: 'FRNGE welcome window with the artwork for ALSO, the latest release.' }]
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <DesktopBootRegistration />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
