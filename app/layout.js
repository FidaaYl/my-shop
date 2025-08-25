import './globals.css'
import { Inter } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import Navbar from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { WishlistProvider } from '@/contexts/WishlistContext'; // ✅ Import the new provider

import { CartProvider } from '../contexts/CartContext'
import { Toaster } from 'sonner'; // <-- Import the Toaster

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata = {
  title: 'My Shop - Modern E-commerce',
  description: 'Discover amazing products at great prices',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>

          <div className="min-h-screen flex flex-col">
             <WishlistProvider>
            <CartProvider>
            <Toaster position="top-right" richColors /> 
            <Navbar />
            <main className="flex-1">
              {children}
                      <Toaster position="top-right" />

            </main>
            <Footer />
            
            
            {/* You would add your persistent Footer component here */}
          </CartProvider>
          </WishlistProvider>

          
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

