import './globals.css'
import { Inter } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import Navbar from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { CartProvider } from '../contexts/CartContext'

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
            <CartProvider>
            {/* You would add your persistent Header/Navbar component here */}
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            
            
            {/* You would add your persistent Footer component here */}
          </CartProvider>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

