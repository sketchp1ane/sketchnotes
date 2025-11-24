// app/blog/page.tsx
import Link from 'next/link'
import { getAllPostsMeta } from '@/lib/posts'

export default function BlogPage() {
  const posts = getAllPostsMeta()

  return (
    <main className="min-h-screen bg-(--bg) text-(--text)">
      <div className="mx-auto max-w-3xl space-y-10 px-6 py-12">
        {/* Header */}
        <header className="space-y-3">
          <p className="text-xs tracking-[0.25em] text-(--subtle) uppercase">BLOG</p>
          <h1 className="text-3xl font-semibold tracking-tight">
            所有笔记 · SketchNotes
          </h1>
          <p className="text-sm text-(--subtle)">
            手撕 HTML/CSS/JS、算法题解、前端项目拆解、CS61C 学习记录。
          </p>
        </header>

        {/* Posts List */}
        <section className="space-y-6">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block">
              <article className="flex min-h-[140px] flex-col justify-between rounded-2xl border border-(--border) bg-white px-6 py-5 shadow-[0_4px_12px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
                <div className="space-y-2">
                  <h2 className="text-lg leading-snug font-medium text-(--text)">
                    {post.title}
                  </h2>

                  <p className="text-sm text-(--subtle)">{post.summary}</p>
                </div>

                <p className="mt-3 text-[11px] text-(--subtle)">{post.date}</p>
              </article>
            </Link>
          ))}
        </section>

        {/* Back home */}
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-xs text-(--subtle) hover:text-(--text)"
        >
          ← 回到首页
        </Link>
      </div>
    </main>
  )
}
