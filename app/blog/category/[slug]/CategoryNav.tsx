'use client'

// CategoryNav.tsx
// Client Component — Sticky navigation بین دسته‌ها
// با magnetic hover + animated active indicator (layoutId)

import { motion, useReducedMotion } from 'framer-motion'
import { useState, useRef, type MouseEvent } from 'react'
import Link from 'next/link'
import type { Category } from '@/lib/categories'

interface Props {
  categories: Category[]
  activeSlug: string
  isFa: boolean
}

const easeOut = [0.22, 1, 0.36, 1] as const

export function CategoryNav({ categories, activeSlug, isFa }: Props) {
  const prefersReduced = useReducedMotion()
  const [hovered, setHovered] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left
    const pills = Array.from(
      containerRef.current?.querySelectorAll<HTMLAnchorElement>('[data-slug]') || []
    )
    let closest: string | null = null
    let minDist = Infinity
    for (const p of pills) {
      const pRect = p.getBoundingClientRect()
      const cx = pRect.left - rect.left + pRect.width / 2
      const dist = Math.abs(cx - x)
      if (dist < minDist && dist < 100) {
        minDist = dist
        closest = p.dataset.slug || null
      }
    }
    setHovered(closest)
  }

  if (categories.length === 0) return null

  return (
    <nav
      aria-label={isFa ? 'دسته‌بندی مقالات' : 'Article categories'}
      className="sticky top-0 z-20 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-xl backdrop-saturate-[180%] border-b border-black/[0.08] dark:border-white/[0.08] px-6 py-3.5"
    >
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHovered(null)}
        className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* دکمه‌ی «همه» */}
        <CategoryPill
          slug="all"
          name={isFa ? 'همه' : 'All'}
          href="/blog"
          isActive={false}
          isHovered={hovered === 'all'}
          prefersReduced={prefersReduced}
        />

        {categories.slice(0, 12).map((c) => (
          <CategoryPill
            key={c.slug}
            slug={c.slug}
            name={isFa ? c.nameFa : c.nameEn}
            href={`/blog/category/${c.slug}`}
            isActive={c.slug === activeSlug}
            isHovered={hovered === c.slug}
            count={c.count}
            prefersReduced={prefersReduced}
          />
        ))}
      </div>
    </nav>
  )
}

interface PillProps {
  slug: string
  name: string
  href: string
  isActive: boolean
  isHovered: boolean
  count?: number
  prefersReduced: boolean | null
}

function CategoryPill({
  slug,
  name,
  href,
  isActive,
  isHovered,
  count,
  prefersReduced,
}: PillProps) {
  return (
    <motion.div
      initial={false}
      animate={{
        scale: isHovered && !prefersReduced ? 1.04 : 1,
        y: isHovered && !prefersReduced ? -2 : 0,
      }}
      whileTap={prefersReduced ? {} : { scale: 0.97 }}
      transition={{ duration: 0.25, ease: easeOut }}
      className="relative flex-shrink-0"
    >
      <Link
        href={href}
        data-slug={slug}
        className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors duration-250 ${
          isActive
            ? 'text-vercel-white'
            : 'text-neutral-600 dark:text-neutral-400 hover:text-vercel-black dark:hover:text-vercel-white'
        }`}
      >
        <span className="relative z-10">{name}</span>
        {count !== undefined && (
          <span className="relative z-10 text-[11px] font-semibold opacity-60">
            {count}
          </span>
        )}
        {isActive && (
          <motion.span
            layoutId="active-pill-bg"
            transition={{ duration: 0.4, ease: easeOut }}
            aria-hidden
            className="absolute inset-0 bg-vercel-black dark:bg-vercel-white rounded-full -z-0"
          />
        )}
      </Link>
    </motion.div>
  )
}
