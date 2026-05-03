import { NextResponse } from 'next/server'
import { createMeme } from '@/lib/store'

export async function POST(request: Request) {
  try {
    const { templateId, name, message } = await request.json()

    if (!templateId || !name?.trim()) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const meme = createMeme(templateId, name, message ?? '')
    return NextResponse.json({ slug: meme.slug })
  } catch {
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
