'use client'

// not-found.tsx — 404 با انیمیشن
// منطبق با Tailwind + dark mode
// رنگ accent صورتی (Preview Pink) برای تفاوت با category

import Link from 'next/link'
import { motion } from 'framer-motion'

const easeOut = [0.22, 1, 0.36, 1] as const

export default function NotFound() {
  return (
    <div
      dir="rtl"
      className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-24 bg-white dark:bg-zinc-950"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: easeOut }}
        className="text-[clamp(120px,25vw,240px)] font-bold leading-none tracking-tighter bg-gradient-to-br from-[#de1d8d] to-vercel-black dark:to-zinc-900 bg-clip-text text-transparent"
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
        برچسب پیدا نشد
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.3 }}
        className="text-base text-neutral-600 dark:text-neutral-400 mb-8 max-w-md"
      >
        این برچسب وجود ندارد یا هنوز مقاله‌ای با آن منتشر نشده است.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.4 }}
      >
        <Link
          href="/blog"
          className="inline-flex items-center px-6 py-3 bg-vercel-black text-vercel-white dark:bg-vercel-white dark:text-vercel-black rounded-full text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
        >
          ← بازگشت به وبلاگ
        </Link>
      </motion.div>
    </div>
  )
}
