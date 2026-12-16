'use client'

// CategoryHeader.tsx
// Client Component — انیمیشن هدر صفحه‌ی دسته
// با stagger letter animation + parallax موقع scroll + dark mode

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

interface Props {
  nameFa: string
  nameEn: string
  count: number
  isFa: boolean
}

const easeOut = [0.22, 1, 0.36, 1] as const

export function CategoryHeader({ nameFa, nameEn, count, isFa }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const bgOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const displayName = isFa ? nameFa : nameEn
  const letters = Array.from(displayName)

  return (
    <header
      ref={ref}
      className="relative overflow-hidden bg-neutral-50 dark:bg-zinc-950 pt-32 pb-20 px-6 text-center"
    >
      {/* Background orb با parallax */}
      {!prefersReduced && (
        <motion.div
          style={{ y: bgY, opacity: bgOpacity }}
          aria-hidden
          className="absolute top-[-40%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none -z-10 blur-[40px]"
        >
          <div className="w-full h-full bg-[radial-gradient(circle,rgba(10,114,239,0.25)_0%,rgba(10,114,239,0)_70%)]" />
        </motion.div>
      )}

      <div className="max-w-4xl mx-auto">
        {/* Tag بالا */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut }}
          className="inline-flex items-center gap-2 mb-6 text-xs tracking-[2px] text-neutral-500 dark:text-neutral-400 font-mono"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-vercel-develop shadow-[0_0_12px_rgba(10,114,239,0.8)]" />
          CATEGORY · {nameEn.toUpperCase()}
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

        {/* زیرعنوان با تعداد مقالات */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut, delay: 0.5 }}
          className="text-base text-neutral-600 dark:text-neutral-400"
        >
          {isFa
            ? `${count} مقاله تخصصی در این دسته`
            : `${count} articles in this category`}
        </motion.p>

        {/* خط accent پایین */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: easeOut, delay: 0.6 }}
          style={{ originX: isFa ? 1 : 0 }}
          className="mx-auto mt-10 w-20 h-0.5 bg-gradient-to-r from-transparent via-vercel-develop to-transparent"
          aria-hidden
        />
      </div>
    </header>
  )
}
