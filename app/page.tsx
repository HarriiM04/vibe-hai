import type { Metadata } from 'next'
import Link from 'next/link'
import { templates } from '@/data/templates'
import TemplateCard from '@/components/TemplateCard'

export const metadata: Metadata = {
  title: 'Basshai — Drop a Vibe 🔥',
  description: 'Animated memes. One tap. WhatsApp ready. Pick your vibe and send it.',
}

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-10 max-w-lg mx-auto">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/8 border border-white/12 text-sm text-white/60 font-semibold mb-5">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        Made for WhatsApp
      </div>

      {/* Headline */}
      <h1 className="text-5xl sm:text-6xl font-black text-white text-center leading-tight mb-2">
        Drop a{' '}
        <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
          Vibe
        </span>{' '}
        🔥
      </h1>
      <p className="text-white/50 text-base text-center mb-10">
        Animated memes · One tap · No boring forms
      </p>

      {/* Cards */}
      <section id="template-grid" className="w-full grid grid-cols-2 gap-4">
        {templates.map((t) => (
          <TemplateCard key={t.id} template={t} />
        ))}
      </section>

      {/* How it works */}
      <div className="mt-12 w-full grid grid-cols-3 gap-4 text-center">
        {[
          { icon: '🎯', label: 'Pick vibe' },
          { icon: '💬', label: 'Tap caption' },
          { icon: '💚', label: 'Share' },
        ].map(({ icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <span className="text-2xl">{icon}</span>
            <span className="text-white/40 text-xs font-semibold">{label}</span>
          </div>
        ))}
      </div>

      <footer className="mt-10 text-white/20 text-xs text-center flex flex-col gap-2">
        <p>basshai.in — No sign-up. Totally free.</p>
        <Link href="/about" className="hover:text-white/40 underline decoration-white/10 underline-offset-4">
          About Us
        </Link>
      </footer>
    </main>
  )
}
