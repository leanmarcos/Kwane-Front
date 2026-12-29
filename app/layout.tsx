import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Anton, Archivo } from 'next/font/google'
import './globals.css'

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
})

const description =
  'VANTA builds field-ready cinema cameras, wearable POV systems and smart telescopes for the shots, skies and stories you only get once.'

export const metadata: Metadata = {
  metadataBase: new URL('https://vantaoptics.com'),
  title: {
    default: 'Kwane Inc. Optics — See it first.',
    template: '%s — VANTA Optics',
  },
  description,
  applicationName: 'VANTA Optics',
  keywords: [
    'VANTA Optics',
    'POV camera',
    'cinema camera',
    'smart telescope',
    'wildlife filmmaking',
    'astrophotography',
    'field cameras',
  ],
  openGraph: {
    type: 'website',
    siteName: 'VANTA Optics',
    title: 'VANTA Optics — See it first.',
    description,
    images: [
      {
        url: '/images/slide-hook.webp',
        width: 1248,
        height: 832,
        alt: 'Macro photograph of an eye reflecting a golden savanna and a camera lens',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VANTA Optics — See it first.',
    description,
    images: ['/images/slide-hook.webp'],
  },
}

export const viewport: Viewport = {
  themeColor: '#08090A',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${anton.variable} ${archivo.variable} bg-ink`}>
      <body className="bg-ink font-sans text-paper antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
