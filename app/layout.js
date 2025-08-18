// app/layout.jsx

import { Outfit } from 'next/font/google';
import './globals.css';
import Providers from '@/components/ThemeProvider';

const outfit = Outfit({ subsets: ['latin'], weight: ['300', '400', '500', '700', '900'] });

export const metadata = {
  title: 'AURA | Beyond Aesthetics',
  description: 'The future of eCommerce design.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* The outfit.className ensures the font is loaded efficiently */}
      <body className={`${outfit.className} bg-gray-50 dark:bg-gray-900`}>
        <Providers>
          {/* Your actual page content will be injected here */}
          {children}
        </Providers>
      </body>
    </html>
  );
}