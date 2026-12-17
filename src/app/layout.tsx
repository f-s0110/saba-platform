import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: 'САБА | Приватно средно училиште', template: '%s | САБА' },
  description: 'САБА – прво приватно стручно средно училиште во Македонија. Уписи 2026/27 во Скопје, Штип и Битола, Erasmus+ проекти и новости од училиштето.',
  openGraph: { type: 'website', siteName: 'САБА', locale: 'mk_MK' },
};

export const viewport: Viewport = { themeColor: '#271953', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mk">
      <body>{children}</body>
    </html>
  );
}
