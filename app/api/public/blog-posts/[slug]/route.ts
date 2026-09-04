import { NextRequest, NextResponse } from 'next/server'
import { query, queryOne } from '../../../../../lib/db'

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post: any = await queryOne('SELECT * FROM blog_posts WHERE slug = ? AND is_published = 1', [slug])

  if (!post) {
    return NextResponse.json({ error: 'مقاله یافت نشد' }, { status: 404 })
  }

  // افزایش تعداد بازدید (معادل increment_blog_views در Supabase)
  await query('UPDATE blog_posts SET views = views + 1 WHERE id = ?', [post.id])
  post.views = (post.views || 0) + 1

  // نظرات تایید شده این مقاله
  const comments = await query(
    'SELECT * FROM comments WHERE post_id = ? AND is_approved = 1 ORDER BY created_at DESC',
    [post.id]
  )

  // مقالات مرتبط بر اساس اشتراک تگ‌ها (معادل overlaps('tags', ...))
  let related: any[] = []
  if (post.tags && post.tags.length > 0) {
    const others: any[] = await query(
      'SELECT * FROM blog_posts WHERE is_published = 1 AND id != ?',
      [post.id]
    )
    related = others
      .filter((o: any) => Array.isArray(o.tags) && o.tags.some((t: string) => post.tags.includes(t)))
      .slice(0, 3)
  }

  return NextResponse.json({ post, comments, related })
}
