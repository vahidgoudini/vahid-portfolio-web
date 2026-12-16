'use client'

// PostCard.tsx — نسخه‌ی tag page
// کاملاً مشابه نسخه‌ی category، فقط import شده از lib/tags
// (در آینده می‌توان این را به یک فایل مشترک در components/blog/ منتقل کرد)

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { BlogPostCard } from '@/lib/tags'

interface Props {
  post: BlogPostCard
  index: number
  isFa: boolean
}

const easeOut = [0.22, 1, 0.36, 1] as const

function toJalali(iso: string): string {
  try {
    const d = new Date(iso)
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(d)
  } catch {
    return ''
  }
}

function toGregorian(iso: string): string {
  try {
    const d = new Date(iso)
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(d)
  } catch {
    return ''
  }
}

export function PostCard({ post, index, isFa }: Props) {
  const prefersReduced = useReducedMotion()

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: prefersReduced ? 0 : 40,
      scale: prefersReduced ? 1 : 0.96,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: easeOut },
    },
  }

  const title = isFa ? post.title_fa : post.title_en
  const excerpt = isFa ? post.excerpt_fa : post.excerpt_en
  const contentTypeLabel = post.content_type
    ? post.content_type === 'pillar'
      ? (isFa ? 'پایه' : 'Pillar')
      : post.content_type === 'cluster'
        ? (isFa ? 'خوشه' : 'Cluster')
        : (isFa ? 'استاندارد' : 'Standard')
    : null

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: Math.min(index * 0.08, 0.4) }}
    >
      <Link
        href={`/blog/${post.slug}`}
        aria-label={title}
        className="group relative flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] hover:shadow-[0px_0px_0px_1px_rgba(222,29,141,0.3),0px_12px_32px_rgba(0,0,0,0.12),0px_4px_8px_rgba(222,29,141,0.08)] dark:hover:shadow-[0px_0px_0px_1px_rgba(222,29,141,0.5),0px_12px_32px_rgba(0,0,0,0.5)] transition-all duration-500"
      >
        <div className="relative w-full aspect-video overflow-hidden bg-neutral-100 dark:bg-zinc-900">
          {post.cover_image_url ? (
            <img
              src={post.cover_image_url}
              alt={post.cover_image_alt || title}
              loading={index < 4 ? 'eager' : 'lazy'}
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#de1d8d] to-vercel-black dark:to-zinc-900">
              <span className="text-7xl font-bold text-white font-mono">
                {title.slice(0, 2)}
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-white/40 dark:from-zinc-950/40 via-transparent to-transparent pointer-events-none" />

          {contentTypeLabel && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-vercel-black/70 dark:bg-zinc-900/70 text-white text-[11px] font-semibold tracking-wider backdrop-blur-sm">
              {contentTypeLabel}
            </div>
          )}
        </div>

        <div className="p-6 flex-grow flex flex-col">
          <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 mb-3">
            <time dateTime={post.created_at}>
              {isFa ? toJalali(post.created_at) : toGregorian(post.created_at)}
            </time>
            <span className="opacity-50">·</span>
            <span>{post.views} {isFa ? 'بازدید' : 'views'}</span>
          </div>

          <h2 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-2 line-clamp-2 transition-colors duration-300 group-hover:text-[#de1d8d]">
            {title}
          </h2>

          {excerpt && (
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4 line-clamp-2 flex-grow">
              {excerpt}
            </p>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-black/[0.06] dark:border-white/[0.06]">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#de1d8d]">
              {isFa ? 'ادامه مطلب' : 'Read more'}
              <motion.span
                aria-hidden
                className="inline-flex"
                initial={false}
                whileHover={prefersReduced ? {} : { x: isFa ? -4 : 4 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowLeft size={14} strokeWidth={2} />
              </motion.span>
            </span>
            {post.likes > 0 && (
              <span className="text-xs text-neutral-400 dark:text-neutral-500">
                ♥ {post.likes}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
