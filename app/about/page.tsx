import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Basshai — Why we build this',
  description: 'The story behind Basshai - fast, fun, and made for WhatsApp.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-10 max-w-lg mx-auto text-center">
      {/* Back Button */}
      <Link
        href="/"
        className="self-start inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/60 hover:bg-white/10 transition-colors mb-10"
      >
        ← Back
      </Link>

      <h1 className="text-4xl font-black text-white leading-tight mb-6">
        What is{' '}
        <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
          Basshai
        </span>
        ?
      </h1>

      <div className="space-y-8 text-left">
        <section>
          <h2 className="text-xl font-bold text-white/90 mb-2">🚀 Built for Speed</h2>
          <p className="text-white/60 leading-relaxed">
            We noticed that sharing personalized memes often involves too many steps and slow apps.
            Basshai is built to be lightning-fast, letting you go from picking a vibe to sharing on WhatsApp in under 10 seconds.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white/90 mb-2">📱 WhatsApp First</h2>
          <p className="text-white/60 leading-relaxed">
            Everything in Basshai is optimized for how we share in India. No long URLs, no heavy apps to install.
            Just tap, customize, and drop it in the group chat.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white/90 mb-2">✨ Pure & Simple</h2>
          <p className="text-white/60 leading-relaxed">
            No logins, no tracking, no clutter. We believe the web should be fun and easy to use.
            Basshai is a labor of love for everyone who loves a good meme.
          </p>
        </section>
      </div>

      <footer className="mt-16 text-white/20 text-xs">
        © 2026 Basshai — Made with 🔥
      </footer>
    </main>
  )
}
