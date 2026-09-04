import { NextRequest, NextResponse } from 'next/server'
import { query, queryOne } from '../../../lib/db'
import { requireAuth } from '../../../lib/auth'

export async function GET() {
  const row = await queryOne('SELECT * FROM site_settings WHERE id = 1')
  return NextResponse.json(row || {})
}

export async function PUT(request: NextRequest) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const body = await request.json()

  const sql = `UPDATE site_settings SET
    hero_title_fa=?, hero_title_en=?, hero_bio_fa=?, hero_bio_en=?,
    about_text_fa=?, about_text_en=?, services_title_fa=?, services_title_en=?,
    cases_title_fa=?, cases_title_en=?, about_title_fa=?, about_title_en=?
    WHERE id = 1`

  const values = [
    body.hero_title_fa, body.hero_title_en, body.hero_bio_fa, body.hero_bio_en,
    body.about_text_fa, body.about_text_en, body.services_title_fa, body.services_title_en,
    body.cases_title_fa, body.cases_title_en, body.about_title_fa, body.about_title_en,
  ]

  await query(sql, values)
  const updated = await queryOne('SELECT * FROM site_settings WHERE id = 1')
  return NextResponse.json(updated)
}
