import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'

const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const numeric = JetBrains_Mono({ subsets: ['latin'], variable: '--font-numeric', display: 'swap' })

export const metadata: Metadata = {
  title: 'VELOX — Beyond Every Limit',
  description: 'GPS tracker for running, Army 1600m prep, driving, riding and cycling with live speed, splits, voice coach, AI insights and story posters.',
  applicationName: 'VELOX',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'VELOX', statusBarStyle: 'black-translucent' },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  themeColor: '#05080F',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark bg-background ${display.variable} ${numeric.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
