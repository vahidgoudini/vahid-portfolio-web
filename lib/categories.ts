// lib/categories.ts
// توابع کمکی برای دسته‌بندی مقالات
// منطبق با lib/db.ts شما (query<T> و queryOne<T>)
// بر اساس schema دیتابیس: <db-name> (MariaDB)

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

export interface Category {
  slug: string
  nameFa: string
  nameEn: string
  count: number
}

// تبدیل نام دسته به slug مناسب URL
// حروف فارسی را نگه می‌دارد، فقط فاصله‌ها را به - تبدیل می‌کند
export function slugify(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\u0600-\u06FFa-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

// Helper برای parse کردن فیلد categories
// سه حالت ممکن است:
// 1. string JSON: '["آموزش"]' (از MariaDB مستقیم)
// 2. آرایه واقعی: ["آموزش"] (اگر API یا mysql2 خودش parse کرده باشد)
// 3. null یا undefined
function parseCategoriesArray(value: unknown): string[] {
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

// گرفتن همه‌ی دسته‌بندی‌ها با تعداد مقالات هر کدام
export async function getAllCategories(): Promise<Category[]> {
  const rows = await query<{
    categories_fa: string | string[] | null
    categories_en: string | string[] | null
  }>(
    `SELECT categories_fa, categories_en
     FROM blog_posts
     WHERE is_published = 1
       AND (categories_fa IS NOT NULL OR categories_en IS NOT NULL)`
  )

  const map = new Map<string, Category>()

  for (const r of rows) {
    const fa = parseCategoriesArray(r.categories_fa)
    const en = parseCategoriesArray(r.categories_en)
    const n = Math.max(fa.length, en.length)
    for (let i = 0; i < n; i++) {
      const faName = fa[i] || en[i] || ''
      const enName = en[i] || fa[i] || ''
      const slug = slugify(enName || faName)
      if (!slug) continue
      const existing = map.get(slug)
      if (existing) {
        existing.count += 1
      } else {
        map.set(slug, {
          slug,
          nameFa: faName,
          nameEn: enName,
          count: 1,
        })
      }
    }
  }

  return Array.from(map.values()).sort((a, b) => b.count - a.count)
}

// گرفتن مقالات یک دسته بر اساس slug
export async function getPostsByCategorySlug(slug: string): Promise<{
  posts: BlogPostCard[]
  category: Category | null
}> {
  const rows = await query<BlogPostCard & {
    categories_fa: string | string[] | null
    categories_en: string | string[] | null
  }>(
    `SELECT
       id, slug, title_fa, title_en,
       excerpt_fa, excerpt_en,
       cover_image_url, cover_image_alt,
       content_type, views, likes, focus_keyword,
       created_at, categories_fa, categories_en
     FROM blog_posts
     WHERE is_published = 1
     ORDER BY created_at DESC
     LIMIT 500`
  )

  const posts: BlogPostCard[] = []
  let category: Category | null = null

  for (const r of rows) {
    const fa = parseCategoriesArray(r.categories_fa)
    const en = parseCategoriesArray(r.categories_en)
    const n = Math.max(fa.length, en.length)
    for (let i = 0; i < n; i++) {
      const faName = fa[i] || ''
      const enName = en[i] || ''
      const s = slugify(enName || faName)
      if (s === slug) {
        if (!category) {
          category = {
            slug,
            nameFa: faName || enName,
            nameEn: enName || faName,
            count: 0,
          }
        }
        category.count += 1
        // فیلدهای JSON را جدا کن
        const { categories_fa, categories_en, ...rest } = r
        posts.push(rest)
        break
      }
    }
  }

  return { posts, category }
}