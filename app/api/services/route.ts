import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../lib/db'
import { requireAuth } from '../../../lib/auth'

export async function GET() {
  const rows = await query('SELECT * FROM services ORDER BY id DESC')
  return NextResponse.json(rows)
}

export async function POST(request: NextRequest) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const body = await request.json()

  const sql = `INSERT INTO services (title_fa, title_en, description_fa, description_en, image_url, tags, is_published)
    VALUES (?, ?, ?, ?, ?, ?, ?)`
  const params = [
    body.title_fa, body.title_en, body.description_fa, body.description_en,
    body.image_url, JSON.stringify(body.tags || []), body.is_published !== false ? 1 : 0,
  ]

  const result: any = await query(sql, params)
  const inserted = await query('SELECT * FROM services WHERE id = ?', [result.insertId])
  return NextResponse.json(inserted[0])
}
