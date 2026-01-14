import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SP-360 Car Wash - Touchless & Automatic',
  description: 'Bengaluru\'s first-ever touchless car wash delivers a fast, efficient, and completely scratch-free cleaning experience.',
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
