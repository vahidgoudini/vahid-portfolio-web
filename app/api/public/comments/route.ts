import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../../lib/db'

// ثبت نظر جدید از سمت کاربر عمومی سایت
export async function POST(request: NextRequest) {
  const body = await request.json()
  if (!body.post_id || !body.name || !body.message) {
    return NextResponse.json({ error: 'اطلاعات ناقص است' }, { status: 400 })
  }
  const sql = `INSERT INTO comments (post_id, name, message, is_approved) VALUES (?, ?, ?, 0)`
  const result: any = await query(sql, [body.post_id, body.name, body.message])
  const inserted = await query('SELECT * FROM comments WHERE id = ?', [result.insertId])
  return NextResponse.json(inserted[0])
}
