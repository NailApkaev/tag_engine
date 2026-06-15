import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tag Engine — Умный поиск через теги',
  description: 'Универсальный движок принятия решений через постепенное уточнение предпочтений.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  )
}