
'use client'

// app/not-found.tsx
// Global 404 page — برای همه‌ی مسیرهای غیرموجود سایت
// منطبق با طراحی not-found.tsx صفحه‌ی category ولی با پیام عمومی
// با Tailwind + dark mode + Framer Motion

import Link from 'next/link'
import { motion } from 'framer-motion'

const easeOut = [0.22, 1, 0.36, 1] as const

export default function NotFound() {
  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-24 bg-white dark:bg-zinc-950"
    >
      {/* Background orb برای حس کلی صفحات اصلی */}
      <div
        aria-hidden
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full pointer-events-none -z-10 blur-[60px] opacity-50"
      >
        <div className="w-full h-full bg-[radial-gradient(circle,rgba(10,114,239,0.18)_0%,rgba(10,114,239,0)_70%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: easeOut }}
        className="text-[clamp(120px,25vw,240px)] font-bold leading-none tracking-tighter bg-gradient-to-br from-vercel-develop to-vercel-black dark:to-zinc-900 bg-clip-text text-transparent"
        style={{ fontFamily: 'var(--font-geist-sans), system-ui, sans-serif' }}
      >
        404
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.2 }}
        className="text-2xl md:text-3xl font-semibold text-vercel-black dark:text-vercel-white mt-6 mb-3"
      >
        صفحه‌ای که دنبالش بودی پیدا نشد
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.3 }}
        className="text-base text-neutral-600 dark:text-neutral-400 mb-8 max-w-md leading-relaxed"
      >
        ممکن است آدرس را اشتباه وارد کرده باشی یا این صفحه حذف شده باشد.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-3"
      >
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 bg-vercel-black text-vercel-white dark:bg-vercel-white dark:text-vercel-black rounded-full text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
        >
          ← بازگشت به خانه
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center px-6 py-3 border border-black/10 dark:border-white/10 text-vercel-black dark:text-vercel-white rounded-full text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5 hover:border-black/20 dark:hover:border-white/20"
        >
          رفتن به وبلاگ
        </Link>
      </motion.div>
    </div>
  )
}