import Link from 'next/link'
import type { Metadata } from 'next'
import { getTemplate } from '@/data/templates'
import LottiePlayer from '@/components/LottiePlayer'

interface Props {
  searchParams: Promise<{ t?: string; n?: string; m?: string }>
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { t = 'funny', n = '', m = '' } = await searchParams
  const template = getTemplate(t)
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'
  const ogUrl = `${baseUrl}/api/og?t=${t}&n=${encodeURIComponent(n)}&m=${encodeURIComponent(m)}`

  return {
    title: `${template?.emoji ?? '🎉'} ${n ? n + ' — ' : ''}Basshai`,
    description: m || 'Check out this animated vibe on Basshai!',
    openGraph: {
      title: `${n ? n + ' — ' : ''}${m}`,
      description: 'Animated memes on Basshai. Drop your own vibe!',
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', images: [ogUrl] },
  }
}

export default async function ViewPage({ searchParams }: Props) {
  const { t = 'funny', n = '', m = '' } = await searchParams
  const template = getTemplate(t)

  if (!template) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center gap-4">
        <p className="text-4xl">😕</p>
        <p className="text-white/60">Vibe not found.</p>
        <Link href="/" className="text-white underline">Go home</Link>
      </main>
    )
  }

  const caption = decodeURIComponent(m)
  const name = decodeURIComponent(n)

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8 gap-6 max-w-sm mx-auto">
      {/* Badge */}
      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r ${template.gradient} text-white font-bold text-sm shadow-lg`}>
        {template.emoji} {template.label} Vibe
      </div>

      {/* Animation */}
      <div className="w-full max-w-[280px] aspect-square rounded-3xl overflow-hidden bg-white/5 border border-white/10 shadow-2xl mx-auto">
        <LottiePlayer src={template.lottieUrl} autoplay loop className="w-full h-full" />
      </div>

      {/* Name + Caption */}
      <div className="w-full text-center space-y-2 px-2">
        {name && <h1 className="text-3xl font-black text-white">{name}</h1>}
        {caption && <p className="text-white/75 text-lg leading-relaxed">{caption}</p>}
      </div>

      {/* CTA */}
      <Link
        href="/"
        id="create-own-cta"
        className={`w-full py-4 rounded-2xl bg-gradient-to-r ${template.gradient} text-white font-black text-center text-lg shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 block`}
      >
        Drop your own Vibe 🔥
      </Link>

      <p className="text-white/25 text-xs">basshai.in</p>
    </main>
  )
}
