'use client'

// TagView.tsx
// Client Component — orchestrator برای کل صفحه‌ی tag
// از useLanguage() تو برای i18n استفاده می‌کند

import { motion } from 'framer-motion'
import { useLanguage } from '@/components/context/LanguageContext'
import { TagHeader } from './TagHeader'
import { TagNav } from './TagNav'
import { PostCard } from './PostCard'
import type { BlogPostCard, Tag } from '@/lib/tags'

interface Props {
  posts: BlogPostCard[]
  tag: Tag
  allTags: Tag[]
}

const easeOut = [0.22, 1, 0.36, 1] as const

export function TagView({ posts, tag, allTags }: Props) {
  const { lang } = useLanguage()
  const isFa = lang === 'fa'

  return (
    <motion.main
      dir={isFa ? 'rtl' : 'ltr'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: easeOut }}
      className="relative z-10 w-full max-w-6xl mx-auto"
    >
      <TagHeader name={tag.name} count={tag.count} isFa={isFa} />

      <TagNav tags={allTags} activeSlug={tag.slug} isFa={isFa} />

      {posts.length === 0 ? (
        <EmptyState isFa={isFa} />
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 py-16">
          {posts.map((post, i) => (
            <PostCard key={post.id} post={post} index={i} isFa={isFa} />
          ))}
        </section>
      )}
    </motion.main>
  )
}

function EmptyState({ isFa }: { isFa: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
      <div className="text-6xl font-mono text-neutral-300 dark:text-neutral-700 mb-6">
        ∅
      </div>
      <h2 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-2">
        {isFa ? 'هنوز مقاله‌ای با این برچسب منتشر نشده' : 'No posts with this tag yet'}
      </h2>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-8">
        {isFa ? 'به‌زودی مقالات با این برچسب اضافه می‌شوند.' : 'Articles will be added soon.'}
      </p>
      <a
        href="/blog"
        className="inline-flex items-center px-5 py-2.5 bg-vercel-black text-vercel-white dark:bg-vercel-white dark:text-vercel-black rounded-full text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5"
      >
        {isFa ? '← بازگشت به همه‌ی مقالات' : '← Back to all posts'}
      </a>
    </div>
  )
}
