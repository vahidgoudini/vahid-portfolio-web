import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../lib/db'
import { requireAuth } from '../../../lib/auth'

export async function GET() {
  const rows = await query('SELECT * FROM cases ORDER BY id DESC')
  return NextResponse.json(rows)
}

export async function POST(request: NextRequest) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const body = await request.json()

  const sql = `INSERT INTO cases
    (title_fa, title_en, category_fa, category_en, description_fa, description_en, image_url,
     tags, is_published, client_name, year, industry, content_fa, content_en, slug, gallery,
     categories_fa, categories_en)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`

  const params = [
    body.title_fa, body.title_en, body.category_fa || null, body.category_en || null,
    body.description_fa, body.description_en, body.image_url,
    JSON.stringify(body.tags || []), body.is_published !== false ? 1 : 0,
    body.client_name, body.year, body.industry, body.content_fa, body.content_en, body.slug,
    JSON.stringify(body.gallery || []),
    JSON.stringify(body.categories_fa || []), JSON.stringify(body.categories_en || []),
  ]

  const result: any = await query(sql, params)
  const inserted = await query('SELECT * FROM cases WHERE id = ?', [result.insertId])
  return NextResponse.json(inserted[0])
}
