import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['700', '800', '900'],
})

export const metadata: Metadata = {
  title: 'Arpan Sharma | MERN Stack Developer',
  description: "Building scalable and modern web applications with MERN Stack. Full-stack developer specializing in React, Node.js, and MongoDB.",
  keywords: 'MERN Stack Developer, Full Stack Developer, React Developer, Node.js Developer, Arpan Sharma, Web Developer',
  authors: [{ name: 'Arpan Sharma' }],
  creator: 'Arpan Sharma',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://arpansharma.dev',
    title: 'Arpan Sharma | MERN Stack Developer',
    description: "Building scalable and modern web applications with MERN Stack. Full-stack developer specializing in React, Node.js, and MongoDB.",
    siteName: 'Arpan Sharma Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arpan Sharma | MERN Stack Developer',
    description: "Building scalable and modern web applications with MERN Stack.",
    creator: '@arpansharma',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: '',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
