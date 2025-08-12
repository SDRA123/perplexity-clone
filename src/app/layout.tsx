import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Footer } from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Perplexity Clone - AI Search Assistant',
  description: 'A modern AI search interface inspired by Perplexity.ai',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}> 
        <div className="min-h-screen md:pl-20">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
