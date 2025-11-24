// components/site-header.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Blog' },
  { href: '/projects', label: 'Projects' }, // 未来：项目/案例
  { href: '/notes', label: 'Notes' }, // 未来：零散笔记/CS61C
  { href: '/about', label: 'About' },
]

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(href + '/')
}

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="mb-8">
      <div className="flex items-center justify-between rounded-full border border-(--border) bg-white/80 px-4 py-2 shadow-sm backdrop-blur-md">
        {/* 左侧：品牌 + 小状态 */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight transition hover:opacity-80"
          >
            SketchNotes
          </Link>
          <span className="rounded-full border border-(--border) px-2 py-0.5 text-[10px] tracking-[0.18em] text-(--subtle) uppercase">
            v0.1
          </span>
        </div>

        {/* 中间：主导航 */}
        <nav className="hidden items-center gap-1 text-xs md:flex md:text-sm">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'rounded-full px-3 py-1.5 transition',
                  active ? 'bg-black text-white' : 'text-(--subtle) hover:bg-gray-100'
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* 右侧：搜索 + 主题切换（未来功能占位） */}
        <div className="flex items-center gap-2">
          {/* 搜索按钮：以后可以接搜索弹窗 */}
          <button
            type="button"
            className="hidden items-center gap-1 rounded-full border border-(--border) px-3 py-1 text-[11px] tracking-[0.16em] text-(--subtle) uppercase hover:bg-gray-50 sm:inline-flex"
          >
            <span className="text-xs">Search</span>
          </button>

          {/* 主题切换：以后接入暗色模式 */}
          <button
            type="button"
            aria-label="Toggle theme"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-(--border) text-xs text-(--subtle) hover:bg-gray-50"
          >
            ☀️
          </button>
        </div>
      </div>
    </header>
  )
}
