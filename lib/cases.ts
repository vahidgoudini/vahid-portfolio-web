import { query, queryOne } from '@/lib/db'

type Row = Record<string, any>

function plain<T>(row: T): T {
  return JSON.parse(JSON.stringify(row))
}

// تگ‌ها و گالری ممکن است آرایه یا رشته JSON باشند
function parseList(v: unknown): string[] {
  if (Array.isArray(v)) return v.filter((x): x is string => typeof x === 'string')
  if (typeof v === 'string' && v.trim()) {
    try {
      const p = JSON.parse(v)
      return Array.isArray(p) ? p.filter((x: unknown): x is string => typeof x === 'string') : []
    } catch {
      return []
    }
  }
  return []
}

export async function getAllPublishedCaseSlugs(): Promise<string[]> {
  const rows = await query<{ slug: string }>('SELECT slug FROM cases WHERE is_published = 1')
  return rows.map((r) => r.slug).filter(Boolean)
}

export async function getPublishedCase(slug: string): Promise<Row | null> {
  const row = await queryOne<Row>('SELECT * FROM cases WHERE slug = ? AND is_published = 1', [slug])
  if (!row) return null
  const project = plain(row)
  project.tags = parseList(project.tags)
  project.gallery = parseList(project.gallery)
  return project
}

export async function getSimilarCases(id: number): Promise<Row[]> {
  const rows = await query<Row>(
    'SELECT id, slug, title_fa, title_en, image_url, category_fa, category_en FROM cases WHERE is_published = 1 AND id != ? ORDER BY id DESC LIMIT 3',
    [id]
  )
  return plain(rows)
}
