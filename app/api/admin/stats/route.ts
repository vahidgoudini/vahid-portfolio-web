import { NextRequest, NextResponse } from 'next/server'
import { queryOne } from '../../../../lib/db'
import { requireAuth } from '../../../../lib/auth'

export async function GET(request: NextRequest) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })

  const [services, cases, posts, consultations]: any[] = await Promise.all([
    queryOne('SELECT COUNT(*) as count FROM services'),
    queryOne('SELECT COUNT(*) as count FROM cases'),
    queryOne('SELECT COUNT(*) as count FROM blog_posts'),
    queryOne('SELECT COUNT(*) as count FROM consultations'),
  ])

  return NextResponse.json({
    services: services.count,
    cases: cases.count,
    posts: posts.count,
    consultations: consultations.count,
  })
}
