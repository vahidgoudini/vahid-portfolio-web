import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../lib/db'
import { requireAuth } from '../../../lib/auth'

export async function GET() {
  const rows = await query('SELECT * FROM pages ORDER BY id DESC')
  return NextResponse.json(rows)
}

export async function POST(request: NextRequest) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const body = await request.json()

  const sql = `INSERT INTO pages (title_fa, title_en, slug, content_fa, content_en, is_published)
    VALUES (?, ?, ?, ?, ?, ?)`
  const params = [
    body.title_fa, body.title_en, body.slug, body.content_fa, body.content_en,
    body.is_published !== false ? 1 : 0,
  ]

  const result: any = await query(sql, params)
  const inserted = await query('SELECT * FROM pages WHERE id = ?', [result.insertId])
  return NextResponse.json(inserted[0])
}
