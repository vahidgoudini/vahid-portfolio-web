import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../lib/db'
import { requireAuth } from '../../../lib/auth'

// لیست نظرات تایید نشده به همراه عنوان مقاله (جایگزین join سوپابیس)
export async function GET(request: NextRequest) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const rows = await query(`
    SELECT c.*, b.title_fa AS post_title_fa, b.title_en AS post_title_en
    FROM comments c
    LEFT JOIN blog_posts b ON c.post_id = b.id
    WHERE c.is_approved = 0
    ORDER BY c.created_at DESC
  `)
  return NextResponse.json(rows)
}

// ثبت نظر از سمت کاربر عمومی سایت (بدون نیاز به لاگین)
export async function POST(request: NextRequest) {
  const body = await request.json()
  const sql = `INSERT INTO comments (post_id, name, message, is_approved) VALUES (?, ?, ?, 0)`
  const result: any = await query(sql, [body.post_id, body.name, body.message])
  const inserted = await query('SELECT * FROM comments WHERE id = ?', [result.insertId])
  return NextResponse.json(inserted[0])
}
