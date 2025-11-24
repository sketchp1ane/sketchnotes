// components/home/topic-grid.tsx
import Link from 'next/link'

type TopicBlock = {
  title: string
  desc: string
  href: string
}

type TopicGridProps = {
  items: TopicBlock[]
}

export function TopicGrid({ items }: TopicGridProps) {
  return (
    <section className="space-y-4 pb-4">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-(--subtle) uppercase">TOPICS</p>
          <h2 className="mt-1 text-lg font-medium">按主题浏览 · 学习路径</h2>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((block) => (
          <Link
            key={block.title}
            href={block.href}
            className="group card card-hover card-lift px-4 py-4"
          >
            <h3 className="flex items-center justify-between text-sm font-medium">
              <span className="transition-transform group-hover:translate-x-px">
                {block.title}
              </span>
              <span className="text-[11px] text-(--subtle) opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">
                查看 →
              </span>
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-(--subtle)">
              {block.desc}
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}
