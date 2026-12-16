import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import { verifyToken, COOKIE_NAME } from '../../../lib/auth'

function isAuthed(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value
  return token ? !!verifyToken(token) : false
}

export async function POST(request: NextRequest) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: 'دسترسی غیرمجاز' }, { status: 401 })
  }

  const formData = await request.formData()
  const file = formData.get('file') as File | null
  if (!file) {
    return NextResponse.json({ error: 'فایلی ارسال نشده' }, { status: 400 })
  }

  const ext = file.name.split('.').pop()
  const fileName = `${Date.now()}.${ext}`
  const mediaDir = path.join(process.cwd(), 'public', 'media')
  await mkdir(mediaDir, { recursive: true })

  const bytes = await file.arrayBuffer()
  await writeFile(path.join(mediaDir, fileName), Buffer.from(bytes))

  return NextResponse.json({ publicUrl: `/api/media/${fileName}` })
}
