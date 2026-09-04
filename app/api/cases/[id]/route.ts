import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../../lib/db'
import { requireAuth } from '../../../../lib/auth'

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const { id } = await params
  const body = await request.json()

  const sql = `UPDATE cases SET
    title_fa=?, title_en=?, category_fa=?, category_en=?, description_fa=?, description_en=?,
    image_url=?, tags=?, client_name=?, year=?, industry=?, content_fa=?, content_en=?, slug=?,
    gallery=?, categories_fa=?, categories_en=?
    WHERE id=?`

  const values = [
    body.title_fa, body.title_en, body.category_fa || null, body.category_en || null,
    body.description_fa, body.description_en, body.image_url,
    JSON.stringify(body.tags || []), body.client_name, body.year, body.industry,
    body.content_fa, body.content_en, body.slug, JSON.stringify(body.gallery || []),
    JSON.stringify(body.categories_fa || []), JSON.stringify(body.categories_en || []), id,
  ]

  await query(sql, values)
  const updated = await query('SELECT * FROM cases WHERE id = ?', [id])
  return NextResponse.json(updated[0])
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const { id } = await params
  await query('DELETE FROM cases WHERE id = ?', [id])
  return NextResponse.json({ success: true })
}
