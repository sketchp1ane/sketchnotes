// components/home/latest-posts.tsx
import Link from 'next/link'

export type LatestPost = {
  slug: string
  title: string
  summary: string
  date: string
}

type LatestPostsProps = {
  posts: LatestPost[]
}

export function LatestPosts({ posts }: LatestPostsProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-(--subtle) uppercase">LATEST</p>
          <h2 className="mt-1 text-lg font-medium">最近更新</h2>
        </div>
        <Link href="/blog" className="text-xs text-(--subtle) hover:underline">
          查看全部
        </Link>
      </div>

      <div className="space-y-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="card card-hover card-lift block px-4 py-3"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-[15px] leading-snug font-medium">{post.title}</h3>
              <span className="text-[11px] whitespace-nowrap text-(--subtle)">
                {post.date}
              </span>
            </div>
            <p className="mt-1 text-[13px] text-(--subtle)">{post.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
