import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tamil Astrology Agent',
  description: 'Get personalized Tamil horoscope and birth chart readings powered by AI',
  keywords: ['astrology', 'horoscope', 'tamil', 'birth chart', 'kundali'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
