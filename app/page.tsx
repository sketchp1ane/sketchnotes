// app/page.tsx
import { HomeHero } from '@/components/home/hero';
import { FocusTracks } from '@/components/home/focus-tracks';
import { LatestPosts, LatestPost } from '@/components/home/latest-posts';
import { TopicGrid } from '@/components/home/topic-grid';

const latestPosts: LatestPost[] = [
  {
    slug: 'html-css-handwritten-roadmap',
    title: '从 0 开始补强 HTML/CSS：手撕题拆解路线',
    summary:
      '用面试高频手撕题，把布局、字体、间距这些基础一点一点吃掉。',
    date: '2025-11-24',
  },
  {
    slug: 'debounce-throttle-from-concept-to-implementation',
    title: '防抖与节流：从概念到手写实现',
    summary:
      '不背模板，真正搞懂浏览器事件、时间轴和实现细节。',
    date: '2025-11-23',
  },
  {
    slug: 'cs61c-notes-intro',
    title: 'CS61C / 底层知识：我为什么还在学体系结构',
    summary:
      '前端也需要理解 CPU、内存和性能，这一部分记录我在 CS61C 的学习笔记。',
    date: '2025-11-22',
  },
];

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
];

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
];

export default function HomePage() {
  return (
    <main className="space-y-10">
      <HomeHero />
      <FocusTracks items={focusTracks} />
      <LatestPosts posts={latestPosts} />
      <TopicGrid items={topicBlocks} />
    </main>
  );
}
