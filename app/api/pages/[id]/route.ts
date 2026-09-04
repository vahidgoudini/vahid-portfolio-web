import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../../lib/db'
import { requireAuth } from '../../../../lib/auth'

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const { id } = await params
  const body = await request.json()

  const sql = `UPDATE pages SET title_fa=?, title_en=?, slug=?, content_fa=?, content_en=?, is_published=?
    WHERE id=?`
  const values = [
    body.title_fa, body.title_en, body.slug, body.content_fa, body.content_en,
    body.is_published !== false ? 1 : 0, id,
  ]

  await query(sql, values)
  const updated = await query('SELECT * FROM pages WHERE id = ?', [id])
  return NextResponse.json(updated[0])
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const { id } = await params
  await query('DELETE FROM pages WHERE id = ?', [id])
  return NextResponse.json({ success: true })
}
