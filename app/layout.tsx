import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Artistly - AI Art Generator',
  description: 'Transform your imagination into stunning art with AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
