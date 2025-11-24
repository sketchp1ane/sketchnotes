// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 flex items-center justify-center px-4">
      <div className="max-w-xl w-full space-y-6">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          SKETCHPLANE · DEV NOTES
        </p>

        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
          SketchNotes
        </h1>

        <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
          一个记录前端、算法和计算机基础的个人笔记本。
          Less theory, more code. 所有内容都围绕「面试 + 实战」来整理。
        </p>

        <div className="flex items-center gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 transition"
          >
            进入博客
          </Link>

          <span className="text-xs text-zinc-500">
            先从几篇「手撕题拆解」开始也行
          </span>
        </div>
      </div>
    </main>
  );
}
