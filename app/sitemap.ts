import type { MetadataRoute } from 'next'
import { query } from '@/lib/db'
import { getAllServices } from '@/lib/services'
import { getAllCategories } from '@/lib/categories'
import { getAllTags } from '@/lib/tags'

export const revalidate = 3600

const SITE = 'https://vahidgoudini.ir'

type Row = { slug: string; created_at: string | Date | null }

async function safe<T>(label: string, fn: () => Promise<T[]>): Promise<T[]> {
  try {
    return await fn()
  } catch (e) {
    console.error('sitemap:', label, e)
    return []
  }
}

const entry = (path: string, date?: string | Date | null) => ({
  url: SITE + path,
  ...(date ? { lastModified: new Date(date) } : {}),
})

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, cases, services, categories, tags] = await Promise.all([
    safe('posts', () => query<Row>('SELECT slug, created_at FROM blog_posts WHERE is_published = 1')),
    safe('cases', () => query<Row>('SELECT slug, created_at FROM cases WHERE is_published = 1')),
    safe('services', getAllServices),
    safe('categories', getAllCategories),
    safe('tags', getAllTags),
  ])

  const enc = encodeURIComponent

  return [
    entry('/'),
    entry('/blog'),
    entry('/services'),
    ...posts.map((p) => entry(`/blog/${enc(p.slug)}`, p.created_at)),
    ...cases.map((c) => entry(`/cases/${enc(c.slug)}`, c.created_at)),
    ...services.map((s) => entry(`/services/${enc(s.slug)}`)),
    ...categories.map((c) => entry(`/blog/category/${enc(c.slug)}`)),
    ...tags.map((t) => entry(`/blog/tag/${enc(t.slug)}`)),
  ]
}
