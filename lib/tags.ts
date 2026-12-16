// lib/tags.ts
// توابع کمکی برای برچسب‌های (tags) مقالات
// منطبق با lib/db.ts شما (query<T>)
// بر اساس schema: blog_posts.tags (longtext JSON array)
//
// تفاوت با categories.ts:
// - tags یک فیلد تکی است (نه fa/en موازی)
// - بنابراین یک تکی name داریم (نه nameFa/nameEn)

import { query } from '@/lib/db'

export interface BlogPostCard {
  id: number
  slug: string
  title_fa: string
  title_en: string
  excerpt_fa: string | null
  excerpt_en: string | null
  cover_image_url: string | null
  cover_image_alt: string | null
  content_type: string | null
  views: number
  likes: number
  focus_keyword: string | null
  created_at: string
}

export interface Tag {
  slug: string
  name: string
  count: number
}

// تبدیل نام tag به slug مناسب URL
export function slugifyTag(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\u0600-\u06FFa-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

// Helper برای parse کردن فیلد tags
// سه حالت: string JSON، آرایه واقعی، null
function parseTagsArray(value: unknown): string[] {
  if (!value) return []
  if (Array.isArray(value)) return value.filter((x): x is string => typeof x === 'string')
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value)
      if (Array.isArray(parsed)) {
        return parsed.filter((x): x is string => typeof x === 'string')
      }
    } catch {
      return []
    }
  }
  return []
}

// گرفتن همه‌ی tag‌ها با تعداد مقالات هر کدام
export async function getAllTags(): Promise<Tag[]> {
  const rows = await query<{ tags: string | string[] | null }>(
    `SELECT tags FROM blog_posts WHERE is_published = 1 AND tags IS NOT NULL`
  )

  const map = new Map<string, Tag>()

  for (const r of rows) {
    const tags = parseTagsArray(r.tags)
    for (const tagName of tags) {
      const slug = slugifyTag(tagName)
      if (!slug) continue
      const existing = map.get(slug)
      if (existing) {
        existing.count += 1
      } else {
        map.set(slug, {
          slug,
          name: tagName,
          count: 1,
        })
      }
    }
  }

  // Sort alpha (tags are usually a flat list, alpha is more natural than count)
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name, 'fa'))
}

// گرفتن مقالات یک tag بر اساس slug
export async function getPostsByTagSlug(slug: string): Promise<{
  posts: BlogPostCard[]
  tag: Tag | null
}> {
  const rows = await query<BlogPostCard & {
    tags: string | string[] | null
  }>(
    `SELECT
       id, slug, title_fa, title_en,
       excerpt_fa, excerpt_en,
       cover_image_url, cover_image_alt,
       content_type, views, likes, focus_keyword,
       created_at, tags
     FROM blog_posts
     WHERE is_published = 1
     ORDER BY created_at DESC
     LIMIT 500`
  )

  const posts: BlogPostCard[] = []
  let tag: Tag | null = null

  for (const r of rows) {
    const tags = parseTagsArray(r.tags)
    for (const tagName of tags) {
      const s = slugifyTag(tagName)
      if (s === slug) {
        if (!tag) {
          tag = {
            slug,
            name: tagName,
            count: 0,
          }
        }
        tag.count += 1
        const { tags: _tags, ...rest } = r
        posts.push(rest)
        break
      }
    }
  }

  return { posts, tag }
}
