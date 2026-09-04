import { NextRequest, NextResponse } from 'next/server'
import { query } from '../../../../lib/db'
import { requireAuth } from '../../../../lib/auth'

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const { id } = await params
  const { status } = await request.json()
  await query('UPDATE consultations SET status=? WHERE id=?', [status, id])
  return NextResponse.json({ success: true })
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!requireAuth(request)) return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  const { id } = await params
  await query('DELETE FROM consultations WHERE id=?', [id])
  return NextResponse.json({ success: true })
}
