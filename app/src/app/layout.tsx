import type { Metadata, Viewport } from 'next';
import '@fontsource/anton/400.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import './globals.css';
export const metadata: Metadata = {
  title: 'Coffee Gus·To DLSU-D',
  description: 'Coffee, pasta, wings and cake on Congressional Road, Fatima 1, Dasmariñas. Order online or reserve a table.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon-192.png', apple: '/icon-192.png' },
  robots: { index: false, follow: false }, // prototype: keep out of search until the owner approves
};
export const viewport: Viewport = { themeColor: '#0d0b09', viewportFit: 'cover', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
