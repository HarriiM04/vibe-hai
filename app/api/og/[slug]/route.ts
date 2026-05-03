import { getMeme } from '@/lib/store'
import { getTemplate } from '@/data/templates'
import { ImageResponse } from 'next/og'

// Works on Vercel Edge AND self-hosted Node.js
export const runtime = 'edge'

interface Params {
  params: Promise<{ slug: string }>
}

export async function GET(_request: Request, { params }: Params) {
  const { slug } = await params
  const meme = getMeme(slug)

  const name = meme?.name ?? 'Someone'
  const message = meme?.message ?? 'Sent you a vibe!'
  const template = meme ? getTemplate(meme.templateId) : null
  const emoji = template?.emoji ?? '🎉'
  const color = template?.color ?? '#9333ea'
  const label = template?.label ?? 'Vibe'

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(135deg, #0f0f1a 0%, #1a0a2e 50%, #0a0a1a 100%)`,
          fontFamily: 'sans-serif',
          padding: '60px',
          gap: '24px',
        }}
      >
        {/* Emoji + Label pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: color + '33',
            border: `2px solid ${color}66`,
            borderRadius: '9999px',
            padding: '12px 28px',
          }}
        >
          <span style={{ fontSize: '40px' }}>{emoji}</span>
          <span style={{ fontSize: '24px', color, fontWeight: 700 }}>{label}</span>
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: '72px',
            fontWeight: 900,
            color: '#ffffff',
            textAlign: 'center',
            letterSpacing: '-2px',
          }}
        >
          {name}
        </div>

        {/* Message */}
        <div
          style={{
            fontSize: '32px',
            color: 'rgba(255,255,255,0.65)',
            textAlign: 'center',
            maxWidth: '900px',
            lineHeight: 1.4,
          }}
        >
          {message}
        </div>

        {/* Branding */}
        <div
          style={{
            position: 'absolute',
            bottom: '32px',
            right: '48px',
            fontSize: '20px',
            color: 'rgba(255,255,255,0.25)',
            fontWeight: 600,
          }}
        >
          basshai.in
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
