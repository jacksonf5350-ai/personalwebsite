import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://jacksonfrancis.dev'),
  title: 'Jackson E. Francis | Engineering the Future of Rehabilitation',
  description: 'Biomedical engineer specializing in EMG-driven rehabilitation technology and neural-motor interface systems. Founder of Synaptix - innovative rehabilitation solutions.',
  keywords: 'biomedical engineering, rehabilitation, EMG, neural interface, Synaptix, Jackson Francis, physical therapy, adaptive resistance, signal processing, Arduino, MATLAB, Python',
  authors: [{ name: 'Jackson E. Francis' }],
  creator: 'Jackson E. Francis',
  publisher: 'Jackson E. Francis',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Jackson E. Francis | Engineering the Future of Rehabilitation',
    description: 'Biomedical engineer specializing in EMG-driven rehabilitation technology and neural-motor interface systems. Founder of Synaptix.',
    type: 'website',
    locale: 'en_US',
    url: 'https://jacksonfrancis.dev',
    siteName: 'Jackson E. Francis Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Jackson E. Francis - Biomedical Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jackson E. Francis | Engineering the Future of Rehabilitation',
    description: 'Biomedical engineer specializing in EMG-driven rehabilitation technology and neural-motor interface systems.',
    creator: '@jacksonfrancis',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://jacksonfrancis.dev',
  },
  category: 'technology',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}