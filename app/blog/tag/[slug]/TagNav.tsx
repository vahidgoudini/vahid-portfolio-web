'use client'

// TagNav.tsx
// Client Component — Sticky navigation بین tag‌ها
// با magnetic hover + animated active indicator
// تفاوت با CategoryNav: به /blog/tag/* لینک می‌دهد و active indicator صورتی است

import { motion, useReducedMotion } from 'framer-motion'
import { useState, useRef, type MouseEvent } from 'react'
import Link from 'next/link'
import type { Tag } from '@/lib/tags'

interface Props {
  tags: Tag[]
  activeSlug: string
  isFa: boolean
}

const easeOut = [0.22, 1, 0.36, 1] as const

export function TagNav({ tags, activeSlug, isFa }: Props) {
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

  if (tags.length === 0) return null

  return (
    <nav
      aria-label={isFa ? 'برچسب‌های مقالات' : 'Article tags'}
      className="sticky top-0 z-20 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-xl backdrop-saturate-[180%] border-b border-black/[0.08] dark:border-white/[0.08] px-6 py-3.5"
    >
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHovered(null)}
        className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* دکمه‌ی «همه» */}
        <TagPill
          slug="all"
          name={isFa ? 'همه' : 'All'}
          href="/blog"
          isActive={false}
          isHovered={hovered === 'all'}
          prefersReduced={prefersReduced}
        />

        {/* ۲۰ تگ اول (tags معمولاً بیشتر از categories هستند) */}
        {tags.slice(0, 20).map((t) => (
          <TagPill
            key={t.slug}
            slug={t.slug}
            name={t.name}
            href={`/blog/tag/${t.slug}`}
            isActive={t.slug === activeSlug}
            isHovered={hovered === t.slug}
            count={t.count}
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

function TagPill({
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
            ? 'text-white'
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
            layoutId="active-tag-pill-bg"
            transition={{ duration: 0.4, ease: easeOut }}
            aria-hidden
            // رنگ Preview Pink برای تفاوت با category (که مشکی بود)
            className="absolute inset-0 bg-[#de1d8d] rounded-full -z-0"
          />
        )}
      </Link>
    </motion.div>
  )
}
