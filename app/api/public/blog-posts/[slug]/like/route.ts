import { NextRequest, NextResponse } from 'next/server'
import { query, queryOne } from '../../../../../../lib/db'

export async function POST(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post: any = await queryOne('SELECT id, likes FROM blog_posts WHERE slug = ? AND is_published = 1', [slug])
  if (!post) {
    return NextResponse.json({ error: 'مقاله یافت نشد' }, { status: 404 })
  }
  await query('UPDATE blog_posts SET likes = likes + 1 WHERE id = ?', [post.id])
  return NextResponse.json({ likes: (post.likes || 0) + 1 })
}
