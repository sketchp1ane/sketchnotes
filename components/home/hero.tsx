// components/home/hero.tsx
import Link from 'next/link'

export function HomeHero() {
  return (
    <section className="space-y-4">
      <p className="text-xs tracking-[0.25em] text-(--subtle) uppercase">SKETCHNOTES</p>

      <h1 className="text-3xl leading-tight font-semibold tracking-tight md:text-[2.15rem]">
        为「想成为优秀前端工程师」
        <br />
        准备的系统笔记。
      </h1>

      <p className="max-w-xl text-[15px] text-(--subtle)">
        这里记录我从普通双非一路自学前端的过程：手撕 HTML/CSS/JS、 前端项目拆解、算法与
        CS61C 底层知识。比起「写日记」，我更想把它打造成
        <span className="whitespace-nowrap">「可查的笔记库」。</span>
      </p>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Link
          href="/blog"
          className="rounded-full bg-black px-4 py-2 text-sm text-white transition hover:opacity-90"
        >
          查看所有笔记
        </Link>
        <Link
          href="/about"
          className="rounded-full border border-(--border) px-4 py-2 text-sm transition hover:bg-gray-50"
        >
          关于 SketchPlane
        </Link>
        <span className="text-xs text-(--subtle)">
          优先记录：手撕题拆解、HTML/CSS/JS、CS61C 相关内容。
        </span>
      </div>
    </section>
  )
}
