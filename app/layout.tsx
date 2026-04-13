import React from 'react'
import '../styles/globals.css'
import Navbar from './components/Navbar'
import SmoothScroll from './components/SmoothScroll'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Qwe | 意図から、実行へ。',
  description: '最短距離での問題解決。AIネイティブなプロダクトライン Qwe 公式サイト。',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
        </SmoothScroll>
      </body>
    </html>
  )
}
