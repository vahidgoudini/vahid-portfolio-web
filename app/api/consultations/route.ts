import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../lib/db'
import { requireAuth } from '../../../lib/auth'
import { verifyTurnstile } from '@/lib/turnstile'
import { rateLimit, clientIp } from '@/lib/rateLimit'

const PHONE_RE = /^\+?[0-9\u06F0-\u06F9\u0660-\u0669\s-]{7,20}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

export async function GET(request: NextRequest) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const rows = await query('SELECT * FROM consultations ORDER BY id DESC')
  return NextResponse.json(rows)
}

// ثبت درخواست مشاوره از فرم عمومی سایت (بدون نیاز به لاگین)
export async function POST(request: NextRequest) {
  const ip = clientIp(request)
  const hour = 60 * 60 * 1000
  if (!rateLimit(`consult:${ip}`, 5, hour) || !rateLimit('consult:all', 40, hour)) {
    return NextResponse.json({ error: 'تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.' }, { status: 429 })
  }

  let body: any
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 400 })
  }

  const name = clean(body?.name, 100)
  const phone = clean(body?.phone, 20)
  const email = clean(body?.email, 150)
  const service = clean(body?.service, 100)
  const message = clean(body?.message, 2000)

  if (name.length < 2 || !PHONE_RE.test(phone) || (email && !EMAIL_RE.test(email))) {
    return NextResponse.json({ error: 'اطلاعات واردشده نامعتبر است.' }, { status: 400 })
  }

  const token = clean(body?.turnstileToken, 4096)
  if (!(await verifyTurnstile(token, ip))) {
    return NextResponse.json({ error: 'تأیید کپچا ناموفق بود. دوباره تلاش کنید.' }, { status: 400 })
  }

  await query(
    `INSERT INTO consultations (name, phone, email, service, message, status) VALUES (?, ?, ?, ?, ?, 'new')`,
    [name, phone, email || null, service || null, message || null]
  )

  // اعلان اختیاری (مثلاً webhook در n8n برای ارسال به تلگرام یا بله)
  const hook = process.env.CONSULTATION_WEBHOOK_URL
  if (hook) {
    fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'consultation', name, phone, email, service, message, created_at: new Date().toISOString() }),
      signal: AbortSignal.timeout(5000),
    }).catch(() => {})
  }

  return NextResponse.json({ success: true })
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
