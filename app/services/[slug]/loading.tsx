// app/services/[slug]/loading.tsx

export default function Loading() {
  return (
    <div dir="rtl" className="min-h-screen bg-white dark:bg-zinc-950">
      <div className="relative h-[60vh] min-h-[400px] bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="w-full h-6 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse mb-4" />
        <div className="w-4/5 h-6 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse mb-8" />
        <div className="w-full h-4 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse mb-2" />
        <div className="w-full h-4 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse mb-2" />
        <div className="w-3/4 h-4 rounded bg-neutral-200 dark:bg-zinc-800 animate-pulse" />
      </div>
    </div>
  )
}
