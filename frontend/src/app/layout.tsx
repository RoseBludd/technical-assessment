import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/app/assets/styles/globals.scss'
import cx from '@/app/assets/styles/layout.module.scss'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Metrics Dashboard',
  description: 'A modern metrics dashboard built with Next.js 14',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className={cx['mainContainer']}>
          {children}
        </main>
      </body>
    </html>
  )
} 