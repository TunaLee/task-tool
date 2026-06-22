import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '업무 관리 툴',
  description: '부서 공용 업무 보드와 댓글 기반 업무 관리 웹앱',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full bg-gray-50 text-gray-950">{children}</body>
    </html>
  )
}
