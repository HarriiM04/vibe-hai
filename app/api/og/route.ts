import { ImageResponse } from 'next/og'
import { getTemplate } from '@/data/templates'

export const runtime = 'edge'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const t = searchParams.get('t') ?? 'funny'
  const n = searchParams.get('n') ?? ''
  const m = searchParams.get('m') ?? ''

  const template = getTemplate(t)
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
          background: 'linear-gradient(135deg, #0f0f1a 0%, #1a0a2e 60%, #0a0a1a 100%)',
          padding: '60px',
          gap: '20px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: color + '22', border: `2px solid ${color}55`, borderRadius: '9999px', padding: '10px 28px' }}>
          <span style={{ fontSize: '36px' }}>{emoji}</span>
          <span style={{ fontSize: '22px', color, fontWeight: 700 }}>{label} Vibe</span>
        </div>

        {n && (
          <div style={{ fontSize: '80px', fontWeight: 900, color: '#fff', letterSpacing: '-3px', textAlign: 'center' }}>
            {n}
          </div>
        )}

        {m && (
          <div style={{ fontSize: '36px', color: 'rgba(255,255,255,0.7)', textAlign: 'center', maxWidth: '900px', lineHeight: 1.4 }}>
            {m}
          </div>
        )}

        <div style={{ position: 'absolute', bottom: '32px', right: '48px', fontSize: '20px', color: 'rgba(255,255,255,0.2)', fontWeight: 600 }}>
          basshai.in
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
