import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../lib/db'
import { requireAuth } from '../../../lib/auth'

export async function GET(request: NextRequest) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const rows = await query('SELECT * FROM consultations ORDER BY id DESC')
  return NextResponse.json(rows)
}

// ثبت درخواست مشاوره از فرم عمومی سایت (بدون نیاز به لاگین)
export async function POST(request: NextRequest) {
  const body = await request.json()
  const sql = `INSERT INTO consultations (name, phone, email, service, message, status)
    VALUES (?, ?, ?, ?, ?, 'new')`
  const params = [body.name, body.phone, body.email || null, body.service || null, body.message || null]
  const result: any = await query(sql, params)
  const inserted = await query('SELECT * FROM consultations WHERE id = ?', [result.insertId])
  return NextResponse.json(inserted[0])
}

// حذف گروهی
export async function DELETE(request: NextRequest) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const { ids } = await request.json()
  if (!Array.isArray(ids) || ids.length === 0) {
    return NextResponse.json({ error: 'لیست شناسه‌ها نامعتبر است' }, { status: 400 })
  }
  const placeholders = ids.map(() => '?').join(',')
  await query(`DELETE FROM consultations WHERE id IN (${placeholders})`, ids)
  return NextResponse.json({ success: true })
}
