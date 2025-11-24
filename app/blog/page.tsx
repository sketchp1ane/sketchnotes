// app/blog/page.tsx
import Link from "next/link";

const posts = [
  {
    slug: "html-css-from-scratch",
    title: "从 0 开始补强 HTML/CSS：手撕题拆解路线",
    description: "用面试高频手撕题，把布局、字体、间距这些基础一口一口吃掉。",
  },
  {
    slug: "debounce-throttle-handwriting",
    title: "防抖与节流：从概念到手写实现",
    description: "不背模板，真正搞懂浏览器事件、时间轴和实现细节。",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-2">
          <p className="text-xs text-zinc-500 uppercase tracking-[0.25em]">
            BLOG
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">
            所有笔记 · SketchNotes
          </h1>
          <p className="text-sm text-zinc-400">
            优先记录：手撕 HTML/CSS/JS、算法题解、CS61C 相关内容。先写再完美。
          </p>
        </header>

        <section className="space-y-4">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="border border-zinc-800 rounded-xl p-4 hover:border-zinc-600 transition"
            >
              <Link href={`/blog/${post.slug}`}>
                <h2 className="text-lg font-medium mb-1">{post.title}</h2>
              </Link>
              <p className="text-sm text-zinc-400">{post.description}</p>
            </article>
          ))}
        </section>

        <Link
          href="/"
          className="text-xs text-zinc-500 hover:text-zinc-300 inline-flex items-center gap-1"
        >
          ← 回到首页
        </Link>
      </div>
    </main>
  );
}
