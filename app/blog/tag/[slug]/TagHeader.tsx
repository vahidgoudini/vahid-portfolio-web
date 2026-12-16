'use client'

// TagHeader.tsx
// Client Component — انیمیشن هدر صفحه‌ی tag
// با stagger letter animation + parallax + dark mode
// تفاوت با CategoryHeader: می‌گوید «TAG» به‌جای «CATEGORY» و رنگ accent متفاوت (Preview Pink)

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

interface Props {
  name: string
  count: number
  isFa: boolean
}

const easeOut = [0.22, 1, 0.36, 1] as const

export function TagHeader({ name, count, isFa }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const bgOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const letters = Array.from(name)

  return (
    <header
      ref={ref}
      className="relative overflow-hidden bg-neutral-50 dark:bg-zinc-950 pt-32 pb-20 px-6 text-center"
    >
      {/* Background orb با رنگ Preview Pink (تفاوت با category که آبی بود) */}
      {!prefersReduced && (
        <motion.div
          style={{ y: bgY, opacity: bgOpacity }}
          aria-hidden
          className="absolute top-[-40%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none -z-10 blur-[40px]"
        >
          <div className="w-full h-full bg-[radial-gradient(circle,rgba(222,29,141,0.22)_0%,rgba(222,29,141,0)_70%)]" />
        </motion.div>
      )}

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut }}
          className="inline-flex items-center gap-2 mb-6 text-xs tracking-[2px] text-neutral-500 dark:text-neutral-400 font-mono"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#de1d8d] shadow-[0_0_12px_rgba(222,29,141,0.8)]" />
          TAG · {name.toUpperCase()}
        </motion.div>

        {/* عنوان با stagger letter animation */}
        <h1
          className="text-5xl md:text-7xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white mb-6"
          style={{ perspective: 600 }}
        >
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30, rotateX: -40 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.6,
                ease: easeOut,
                delay: 0.15 + i * 0.025,
              }}
              className="inline-block [transform-origin:bottom]"
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut, delay: 0.5 }}
          className="text-base text-neutral-600 dark:text-neutral-400"
        >
          {isFa
            ? `${count} مقاله با این برچسب`
            : `${count} articles with this tag`}
        </motion.p>

        {/* خط accent با رنگ Preview Pink */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: easeOut, delay: 0.6 }}
          style={{ originX: isFa ? 1 : 0 }}
          className="mx-auto mt-10 w-20 h-0.5 bg-gradient-to-r from-transparent via-[#de1d8d] to-transparent"
          aria-hidden
        />
      </div>
    </header>
  )
}
