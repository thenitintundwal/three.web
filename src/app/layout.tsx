import type { Metadata } from 'next'
import { Crimson_Pro, Caveat } from 'next/font/google'
import React from 'react'
import './globals.css'

const crimsonPro = Crimson_Pro({
  subsets: ['latin'],
  variable: '--font-crimson-pro',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
  adjustFontFallback: false,
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
  fallback: ['Brush Script MT', 'cursive'],
  adjustFontFallback: false,
})

export const metadata: Metadata = {
  title: 'three.web | The Future of Automation',
  description: 'Custom AI agents that speak, chat, and work for you 24/7. Replace manual bottlenecks with intelligent automation infrastructure.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${crimsonPro.variable} ${caveat.variable} antialiased selection:bg-purple-500/30 selection:text-purple-200`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
