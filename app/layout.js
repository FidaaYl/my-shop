// app/layout.js

import './globals.css';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { WishlistProvider } from '@/contexts/WishlistContext';
import { CartProvider } from '@/contexts/CartContext';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/contexts/AuthContext'; // <-- 1. IMPORT

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata = {
  title: 'My Shop - Modern E-commerce',
  description: 'Discover amazing products at great prices',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                    <AuthProvider> {/* <-- 2. WRAP HERE */}

          <WishlistProvider>
            <CartProvider>
              <Toaster position="top-right" richColors /> 
              {children}
            </CartProvider>
          </WishlistProvider>
                    </AuthProvider> {/* <-- 3. AND CLOSE HERE */}

        </ThemeProvider>
      </body>
    </html>
  );
}