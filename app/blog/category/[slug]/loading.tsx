// loading.tsx — Skeleton با shimmer animation
// منطبق با Tailwind + dark mode

export default function Loading() {
  return (
    <div dir="rtl" className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Skeleton header */}
      <div className="relative overflow-hidden bg-neutral-50 dark:bg-zinc-950 pt-32 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
          <div className="w-32 h-4 rounded-full bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
          <div className="w-2/3 max-w-md h-16 rounded-lg bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
          <div className="w-48 h-4 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
        </div>
      </div>

      {/* Skeleton nav */}
      <div className="sticky top-0 z-20 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-xl border-b border-black/[0.08] dark:border-white/[0.08] px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center gap-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="w-20 h-8 rounded-full bg-neutral-200 dark:bg-zinc-800 animate-pulse flex-shrink-0"
            />
          ))}
        </div>
      </div>

      {/* Skeleton grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 py-16 max-w-6xl mx-auto">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]"
          >
            <div className="w-full aspect-video bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
            <div className="p-6 flex flex-col gap-3">
              <div className="w-1/3 h-3 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
              <div className="w-full h-5 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
              <div className="w-4/5 h-5 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
              <div className="w-full h-3 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
              <div className="w-3/4 h-3 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
