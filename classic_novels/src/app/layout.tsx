import type { Metadata } from 'next';
import { Noto_Serif_SC, Inter } from 'next/font/google';
import './globals.css';

const notoSerif = Noto_Serif_SC({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-serif',
  preload: false, // Preloading might fail if not configured correctly for subset
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-primary',
});

export const metadata: Metadata = {
  title: 'Classic Novels | 四大名著',
  description: 'Online reader for Chinese Classic Novels',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body className={`${inter.variable} ${notoSerif.variable}`}>
        {children}
      </body>
    </html>
  );
}
