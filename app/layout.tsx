import type { Metadata } from 'next'
import { Nunito } from 'next/font/google'
import './globals.css'

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Basshai — Send a Vibe 🎉',
  description:
    'Create and share fun animated memes for any occasion — funny, birthday, love, or angry. Share instantly on WhatsApp!',
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'),
  openGraph: {
    title: 'Basshai — Send a Vibe 🎉',
    description: 'Create and share fun animated memes on WhatsApp!',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <meta name="theme-color" content="#0f0f1a" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={`${nunito.className} bg-[#0f0f1a] text-white antialiased min-h-screen`}>
        {children}
      </body>
    </html>
  )
}
