import { query, queryOne } from '@/lib/db'

type Row = Record<string, any>
export type BlogPost = Row & { id: number; slug: string; tags: string[] }

// ردیف دیتابیس را به شیء ساده تبدیل می‌کند (تاریخ → رشته) تا به Client Component برود
function plain<T>(row: T): T {
  return JSON.parse(JSON.stringify(row))
}

function parseTags(v: unknown): string[] {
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

export async function getAllPublishedSlugs(): Promise<string[]> {
  const rows = await query<{ slug: string }>('SELECT slug FROM blog_posts WHERE is_published = 1')
  return rows.map((r) => r.slug).filter(Boolean)
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  const row = await queryOne<Row>('SELECT * FROM blog_posts WHERE slug = ? AND is_published = 1', [slug])
  if (!row) return null
  const post = plain(row)
  post.tags = parseTags(post.tags)
  return post as BlogPost
}

// فقط ستون‌های لازم، تا ایمیل یا IP نویسنده نظر به صفحه نرود
export async function getApprovedComments(postId: number): Promise<Row[]> {
  const rows = await query<Row>(
    'SELECT id, name, message, created_at FROM comments WHERE post_id = ? AND is_approved = 1 ORDER BY created_at DESC',
    [postId]
  )
  return plain(rows)
}

export async function getRelatedPosts(post: BlogPost): Promise<Row[]> {
  if (!post.tags.length) return []
  const rows = await query<Row>(
    'SELECT id, slug, title_fa, title_en, cover_image_url, tags FROM blog_posts WHERE is_published = 1 AND id != ? ORDER BY id DESC',
    [post.id]
  )
  return plain(rows)
    .map((r) => ({ ...r, tags: parseTags(r.tags) }))
    .filter((r) => r.tags.some((t: string) => post.tags.includes(t)))
    .slice(0, 3)
}
