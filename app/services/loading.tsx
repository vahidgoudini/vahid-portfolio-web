// app/services/loading.tsx
// Skeleton با Tailwind + dark mode

export default function Loading() {
  return (
    <div dir="rtl" className="min-h-screen bg-white dark:bg-zinc-950">
      <div className="relative overflow-hidden bg-neutral-50 dark:bg-zinc-950 pt-32 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
          <div className="w-32 h-4 rounded-full bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
          <div className="w-40 h-16 rounded-lg bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
          <div className="w-56 h-4 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 pb-24 auto-rows-[280px]">
        {/* Featured card skeleton */}
        <div className="md:col-span-2 lg:col-span-2 row-span-2 flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
          <div className="h-64 bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
          <div className="p-6 flex flex-col gap-3">
            <div className="w-2/3 h-6 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
            <div className="w-full h-4 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
            <div className="w-4/5 h-4 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
          </div>
        </div>
        {/* Regular cards */}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="row-span-1 flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]"
          >
            <div className="h-32 bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
            <div className="p-6 flex flex-col gap-3">
              <div className="w-3/4 h-5 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
              <div className="w-full h-3 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
              <div className="w-2/3 h-3 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
