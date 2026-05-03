import { NextResponse } from 'next/server'
import { getMeme } from '@/lib/store'

interface Params {
  params: Promise<{ slug: string }>
}

export async function GET(_request: Request, { params }: Params) {
  const { slug } = await params
  const meme = getMeme(slug)

  if (!meme) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  return NextResponse.json(meme)
}
