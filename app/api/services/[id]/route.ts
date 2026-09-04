import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../../lib/db'
import { requireAuth } from '../../../../lib/auth'

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const { id } = await params
  const body = await request.json()

  const sql = `UPDATE services SET title_fa=?, title_en=?, description_fa=?, description_en=?, image_url=?, tags=?
    WHERE id=?`
  const values = [
    body.title_fa, body.title_en, body.description_fa, body.description_en,
    body.image_url, JSON.stringify(body.tags || []), id,
  ]

  await query(sql, values)
  const updated = await query('SELECT * FROM services WHERE id = ?', [id])
  return NextResponse.json(updated[0])
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const { id } = await params
  await query('DELETE FROM services WHERE id = ?', [id])
  return NextResponse.json({ success: true })
}
