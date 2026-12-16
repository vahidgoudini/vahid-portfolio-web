import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../lib/db'
import { verifyToken, COOKIE_NAME } from '../../../lib/auth'

function isAuthed(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value
  return token ? !!verifyToken(token) : false
}

export async function GET() {
  const rows = await query('SELECT * FROM blog_posts ORDER BY id DESC')
  return NextResponse.json(rows)
}

export async function POST(request: NextRequest) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  }
  const body = await request.json()

  const sql = `INSERT INTO blog_posts
    (title_fa, title_en, slug, excerpt_fa, excerpt_en, content_fa, content_en,
     cover_image_url, tags, meta_title, meta_description, meta_title_en, meta_description_en,
     is_published, focus_keyword, related_keywords, content_type, cover_image_alt,
     categories_fa, categories_en, faq_fa, faq_en, canonical_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`

  const params = [
    body.title_fa, body.title_en, body.slug, body.excerpt_fa, body.excerpt_en,
    body.content_fa, body.content_en, body.cover_image_url,
    JSON.stringify(body.tags || []), body.meta_title, body.meta_description,
    body.meta_title_en || null, body.meta_description_en || null,
    body.is_published ? 1 : 0, body.focus_keyword,
    JSON.stringify(body.related_keywords || []), body.content_type, body.cover_image_alt,
    JSON.stringify(body.categories_fa || []), JSON.stringify(body.categories_en || []),
    body.faq_fa, body.faq_en, body.canonical_url || null,
  ]

  const result: any = await query(sql, params)
  const inserted = await query('SELECT * FROM blog_posts WHERE id = ?', [result.insertId])
  return NextResponse.json(inserted[0])
}
