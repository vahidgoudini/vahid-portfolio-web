import { NextRequest, NextResponse } from 'next/server'
import { query, queryOne } from '../../../../../../lib/db'

export async function POST(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { vote } = await request.json()

  if (vote !== 'yes' && vote !== 'no') {
    return NextResponse.json({ error: 'رأی نامعتبر است' }, { status: 400 })
  }

  const post: any = await queryOne('SELECT id, helpful_yes, helpful_no FROM blog_posts WHERE slug = ? AND is_published = 1', [slug])
  if (!post) {
    return NextResponse.json({ error: 'مقاله یافت نشد' }, { status: 404 })
  }

  const column = vote === 'yes' ? 'helpful_yes' : 'helpful_no'
  await query(`UPDATE blog_posts SET ${column} = ${column} + 1 WHERE id = ?`, [post.id])

  return NextResponse.json({
    helpful_yes: vote === 'yes' ? post.helpful_yes + 1 : post.helpful_yes,
    helpful_no: vote === 'no' ? post.helpful_no + 1 : post.helpful_no,
  })
}
