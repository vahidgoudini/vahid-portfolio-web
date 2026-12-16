import { NextRequest, NextResponse } from 'next/server'
import { query, queryOne } from '../../../../../../lib/db'

export async function POST(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { rating } = await request.json()

  if (!rating || rating < 1 || rating > 5) {
    return NextResponse.json({ error: 'امتیاز باید بین ۱ تا ۵ باشد' }, { status: 400 })
  }

  const post: any = await queryOne('SELECT id, rating_sum, rating_count FROM blog_posts WHERE slug = ? AND is_published = 1', [slug])
  if (!post) {
    return NextResponse.json({ error: 'مقاله یافت نشد' }, { status: 404 })
  }

  await query('UPDATE blog_posts SET rating_sum = rating_sum + ?, rating_count = rating_count + 1 WHERE id = ?', [rating, post.id])

  const newSum = post.rating_sum + rating
  const newCount = post.rating_count + 1
  return NextResponse.json({
    average: Math.round((newSum / newCount) * 10) / 10,
    count: newCount,
  })
}
