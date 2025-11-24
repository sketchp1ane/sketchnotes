// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { ReactNode } from 'react'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'SketchNotes',
  description: 'SketchNotes - 前端学习 / 面试 / 生活记录的极简博客',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-(--bg) text-(--text)">
        {/* 页面最大宽度容器 */}
        <div className="mx-auto max-w-4xl px-6 py-10">
          <SiteHeader />

          {/* 页面内容 */}
          <main className="mt-10">{children}</main>
        </div>
      </body>
    </html>
  )
}
