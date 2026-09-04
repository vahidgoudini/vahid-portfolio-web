import { NextResponse } from 'next/server'
import { query } from '../../../../lib/db'

export async function GET() {
  const rows = await query('SELECT * FROM blog_posts WHERE is_published = 1 ORDER BY id DESC')
  return NextResponse.json(rows)
}
