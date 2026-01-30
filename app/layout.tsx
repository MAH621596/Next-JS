import './globals.css'
import { ReactNode } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Oswald } from 'next/font/google'

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-oswald',
})

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={oswald.variable}>
      <body className="bg-white text-[#333] overflow-x-hidden">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
