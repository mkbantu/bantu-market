import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  title: 'Bantu Market — Rwanda\'s Digital Market Platform',
  description: 'Browse products from verified sellers in modern markets across Rwanda. Shop from Rubavu Modern Market and more.',
  manifest: '/manifest.json',
  themeColor: '#16213e',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Bantu Market',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en" className={geist.variable}>
        <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
          {children}
        </body>
      </html>
    </ClerkProvider>
  )
}
