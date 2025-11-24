// components/home/focus-tracks.tsx
type FocusTrack = {
  label: string
  desc: string
}

type FocusTracksProps = {
  items: FocusTrack[]
}

export function FocusTracks({ items }: FocusTracksProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-(--subtle) uppercase">FOCUS</p>
          <h2 className="mt-1 text-lg font-medium">当前主线 · 学习方向</h2>
        </div>
        <span className="hidden text-[11px] text-(--subtle) sm:inline">
          记录的是过程，不是结果。
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="card card-hover card-lift px-4 py-4">
            <p className="text-xs font-medium text-(--subtle)">{item.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-(--text)">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
