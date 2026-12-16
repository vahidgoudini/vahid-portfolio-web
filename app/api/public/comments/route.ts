import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../../lib/db'
import { verifyTurnstile } from '@/lib/turnstile'
import { rateLimit, clientIp } from '@/lib/rateLimit'

function clean(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

// ثبت نظر جدید از سمت کاربر عمومی سایت (نیاز به تأیید ادمین)
export async function POST(request: NextRequest) {
  const ip = clientIp(request)
  const hour = 60 * 60 * 1000
  if (!rateLimit(`comment:${ip}`, 5, hour) || !rateLimit('comment:all', 60, hour)) {
    return NextResponse.json({ error: 'تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.' }, { status: 429 })
  }

  let body: any
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 400 })
  }

  const postId = Number(body?.post_id)
  const name = clean(body?.name, 80)
  const message = clean(body?.message, 2000)
  if (!Number.isInteger(postId) || postId < 1 || name.length < 2 || message.length < 2) {
    return NextResponse.json({ error: 'اطلاعات ناقص یا نامعتبر است.' }, { status: 400 })
  }

  if (!(await verifyTurnstile(clean(body?.turnstileToken, 4096), ip))) {
    return NextResponse.json({ error: 'تأیید کپچا ناموفق بود. دوباره تلاش کنید.' }, { status: 400 })
  }

  const post = await query('SELECT id FROM blog_posts WHERE id = ? AND is_published = 1', [postId])
  if (!post.length) {
    return NextResponse.json({ error: 'مقاله یافت نشد.' }, { status: 404 })
  }

  await query(
    'INSERT INTO comments (post_id, name, message, is_approved) VALUES (?, ?, ?, 0)',
    [postId, name, message]
  )
  return NextResponse.json({ success: true })
}