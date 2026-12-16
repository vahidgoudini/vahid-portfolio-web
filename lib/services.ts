// lib/services.ts
// توابع کمکی برای خدمات
// منطبق با lib/db.ts شما (query<T>)
// بر اساس schema: services table (بدون ستون slug — slug داینامیک از title_en ساخته می‌شود)

import { query } from '@/lib/db'

export interface Service {
  id: number
  title_fa: string
  title_en: string
  description_fa: string
  description_en: string
  image_url: string | null
  tags: string | string[] | null
  is_published: number
  created_at: string
  // slug داینامیک (از title_en ساخته می‌شود، در دیتابیس نیست)
  slug: string
}

// تبدیل title به slug مناسب URL
export function slugifyService(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\u0600-\u06FFa-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

// Helper برای parse کردن tags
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

// افزودن slug داینامیک به هر service
function withSlug(row: Omit<Service, 'slug'>): Service {
  return {
    ...row,
    slug: slugifyService(row.title_en || row.title_fa),
  }
}

// گرفتن همه‌ی خدمات منتشر شده
export async function getAllServices(): Promise<Service[]> {
  const rows = await query<Omit<Service, 'slug'>>(
    `SELECT id, title_fa, title_en, description_fa, description_en,
            image_url, tags, is_published, created_at
     FROM services
     WHERE is_published = 1
     ORDER BY id ASC`
  )
  return rows.map(withSlug)
}

// گرفتن یک خدمت بر اساس slug (داینامیک از title_en)
export async function getServiceBySlug(slug: string): Promise<{
  service: Service | null
  tags: string[]
}> {
  const rows = await query<Omit<Service, 'slug'>>(
    `SELECT id, title_fa, title_en, description_fa, description_en,
            image_url, tags, is_published, created_at
     FROM services
     WHERE is_published = 1
     ORDER BY id ASC`
  )

  for (const row of rows) {
    const s = withSlug(row)
    if (s.slug === slug) {
      return {
        service: s,
        tags: parseTagsArray(row.tags),
      }
    }
  }

  return { service: null, tags: [] }
}

// خدمات مرتبط (بر پایه‌ی tags مشترک) — برای صفحه‌ی detail
export async function getRelatedServices(currentSlug: string, limit = 3): Promise<Service[]> {
  const all = await getAllServices()
  const current = all.find((s) => s.slug === currentSlug)
  if (!current) return []

  const currentTags = parseTagsArray(current.tags)
  if (currentTags.length === 0) {
    // اگر تگ ندارد، فقط ۳ خدمت اول غیر از خودش را برگردان
    return all.filter((s) => s.slug !== currentSlug).slice(0, limit)
  }

  const scored = all
    .filter((s) => s.slug !== currentSlug)
    .map((s) => {
      const sTags = parseTagsArray(s.tags)
      const overlap = sTags.filter((t) => currentTags.includes(t)).length
      return { service: s, score: overlap }
    })
    .sort((a, b) => b.score - a.score)

  return scored.slice(0, limit).map((s) => s.service)
}
