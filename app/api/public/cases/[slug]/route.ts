import { NextRequest, NextResponse } from 'next/server'
import { query, queryOne } from '../../../../../lib/db'

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project: any = await queryOne('SELECT * FROM cases WHERE slug = ? AND is_published = 1', [slug])
  if (!project) {
    return NextResponse.json({ error: 'پروژه یافت نشد' }, { status: 404 })
  }
  const similar = await query(
    'SELECT * FROM cases WHERE is_published = 1 AND id != ? LIMIT 3',
    [project.id]
  )
  return NextResponse.json({ project, similar })
}
