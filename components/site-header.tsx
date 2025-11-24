// components/site-header.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="flex items-center justify-between">
      {/* 左侧 Logo */}
      <Link
        href="/"
        className="text-lg font-semibold tracking-tight transition hover:opacity-80"
      >
        SketchNotes
      </Link>

      {/* 右侧导航 */}
      <nav className="flex items-center gap-4 text-sm text-(--subtle)">
        {navItems.map((item) => {
          const isActive =
            item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'rounded-full px-3 py-1.5 transition',
                'hover:bg-gray-100',
                isActive && 'bg-gray-100 text-black'
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
