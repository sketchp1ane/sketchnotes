// app/blog/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { compileMdx } from '@/lib/mdx'
import { getPostSourceBySlug } from '@/lib/posts'

type PageProps = {
  // Next 15/16：params 是 Promise
  params: Promise<{ slug: string }>
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params

  let source: string
  try {
    source = getPostSourceBySlug(slug)
  } catch {
    notFound()
  }

  // 粗略计算字数 & 阅读时间（按中文 500 字 / 分钟估算）
  const contentWithoutFrontmatter = source.replace(/^---[\s\S]*?---/, '')
  const plain = contentWithoutFrontmatter.replace(/```[\s\S]*?```/g, '')
  const charCount = plain.replace(/\s/g, '').length
  const readingMinutes = Math.max(1, Math.round(charCount / 500))

  const { content, frontmatter } = await compileMdx(source)

  const title = (frontmatter.title as string) ?? ''
  const date = (frontmatter.date as string) ?? ''
  const summary = frontmatter.summary as string | undefined
  const tags = (frontmatter.tags as string[] | undefined) ?? []

  const primaryTag = tags[0]

  return (
    <main className="space-y-8">
      {/* 顶部卡片头部 */}
      <header className="space-y-4 rounded-3xl border border-(--border) bg-white/90 px-5 py-5 shadow-[0_18px_45px_rgba(15,23,42,0.04)] md:px-6 md:py-6">
        {/* 顶部导航行 + 面包屑 */}
        <div className="flex items-center justify-between text-[11px] text-(--subtle)">
          <div className="inline-flex items-center gap-1">
            <Link href="/blog" className="hover:text-(--text)">
              ← 所有笔记
            </Link>
            <span aria-hidden>·</span>
            <span>条目笔记</span>
            {primaryTag && (
              <>
                <span aria-hidden>·</span>
                <span className="tracking-[0.18em] uppercase">{primaryTag}</span>
              </>
            )}
          </div>
          <span className="tracking-[0.22em] uppercase">BLOG POST</span>
        </div>

        {/* 标题 + 摘要 */}
        <div className="space-y-3">
          <h1 className="text-[1.5rem] font-semibold tracking-tight md:text-[1.8rem]">
            {title}
          </h1>

          {summary && (
            <p className="max-w-2xl text-[13px] text-(--subtle) md:text-sm">{summary}</p>
          )}
        </div>

        {/* Meta 行：日期 + 标签 + 阅读时间 */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-(--subtle)">
          {date && <span>{date}</span>}

          <span aria-hidden>·</span>

          <span>
            约 {readingMinutes} 分钟 · {charCount} 字
          </span>

          {tags.length > 0 && (
            <>
              <span aria-hidden>·</span>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-(--border) bg-white px-2 py-[2px]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </header>

      {/* 正文卡片 */}
      <article className="rounded-3xl border border-(--border) bg-white/90 px-5 py-6 shadow-[0_18px_45px_rgba(15,23,42,0.03)] md:px-6 md:py-7">
        <div className="prose">{content}</div>
      </article>

      {/* 底部返回 */}
      <div className="pt-2">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-xs text-(--subtle) hover:text-(--text)"
        >
          ← 返回所有笔记
        </Link>
      </div>
    </main>
  )
}
