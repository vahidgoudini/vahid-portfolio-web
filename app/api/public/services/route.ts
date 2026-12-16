import { NextResponse } from 'next/server'
import { query } from '../../../../lib/db'
import { slugifyService } from '@/lib/services'

export async function GET() {
  const rows = await query<any>('SELECT * FROM services WHERE is_published = 1 ORDER BY id DESC')
  return NextResponse.json(
    rows.map((r) => ({ ...r, slug: slugifyService(r.title_en || r.title_fa || '') }))
  )
}
