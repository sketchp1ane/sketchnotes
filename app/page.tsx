// app/page.tsx
import { HomeHero } from '@/components/home/hero'
import { FocusTracks } from '@/components/home/focus-tracks'
import { LatestPosts, LatestPost } from '@/components/home/latest-posts'
import { TopicGrid } from '@/components/home/topic-grid'
import { getLatestPosts } from '@/lib/posts'

const focusTracks = [
  {
    label: '手撕 HTML/CSS/JS',
    desc: '把基础三件套练到能闭眼写 demo，不再害怕「现场手撕」。',
  },
  {
    label: '前端项目与工程化',
    desc: 'Next.js、React、Tailwind、设计系统、组件抽象与代码风格。',
  },
  {
    label: '算法与数据结构',
    desc: '刷题不是为了背答案，而是为了训练拆题和建模能力。',
  },
  {
    label: 'CS61C / 底层知识',
    desc: '对计算机更底层的好奇心，CPU、指令集、缓存与性能。',
  },
]

const topicBlocks = [
  {
    title: 'HTML / CSS 手撕题',
    desc: '从多行省略、九宫格布局到购物车、音乐播放器，完整拆题思路 + 手写实现。',
    href: '/blog?topic=html-css',
  },
  {
    title: 'JavaScript & 浏览器',
    desc: '防抖节流、事件循环、new 实现、原型链、手写 Promise 等。',
    href: '/blog?topic=javascript',
  },
  {
    title: '前端项目与工程化',
    desc: '围绕 SketchNotes、点餐系统、Dashboard 等项目的拆解与复盘。',
    href: '/blog?topic=projects',
  },
  {
    title: 'CS61C / 计算机体系结构',
    desc: '记录自己理解 pipeline、cache、ISA 的过程，偏备忘录 + 思维导图。',
    href: '/blog?topic=cs61c',
  },
]

export default function HomePage() {
  // 从 MDX 中读取最新 3 篇文章
  const latestPosts = getLatestPosts(3) as LatestPost[]

  return (
    <main className="space-y-10">
      <HomeHero />
      <FocusTracks items={focusTracks} />
      <LatestPosts posts={latestPosts} />
      <TopicGrid items={topicBlocks} />
    </main>
  )
}
