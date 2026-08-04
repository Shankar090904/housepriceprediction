import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'House Price Prediction',
  description: 'AI-powered house price prediction with geospatial analytics, image scoring, and explainability.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
