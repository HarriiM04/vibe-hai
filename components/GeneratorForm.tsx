'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Template } from '@/data/templates'
import LottiePlayer from './LottiePlayer'

interface GeneratorFormProps {
  template: Template
}

export default function GeneratorForm({ template }: GeneratorFormProps) {
  const [selectedCaption, setSelectedCaption] = useState(template.captions[0])
  const [name, setName] = useState('')

  // Build the view URL directly — no server call, no storage, no 404s
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'
  const viewUrl = `${baseUrl}/view?t=${template.id}&n=${encodeURIComponent(name.trim())}&m=${encodeURIComponent(selectedCaption)}`
  const waText = name.trim()
    ? `${name.trim()} — ${selectedCaption}\n\n${viewUrl}`
    : `${selectedCaption}\n\n${viewUrl}`

  const handleShare = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(waText)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-6 gap-5 max-w-sm mx-auto">
      {/* Back */}
      <div className="w-full">
        <Link href="/" className="text-white/40 text-sm hover:text-white/70 transition-colors">← Back</Link>
      </div>

      {/* Badge */}
      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r ${template.gradient} text-white font-bold text-sm shadow-lg`}>
        <span>{template.emoji}</span> {template.label} Vibe
      </div>

      {/* Animation */}
      <div className="w-full max-w-[240px] aspect-square rounded-3xl overflow-hidden bg-white/5 border border-white/10 shadow-2xl mx-auto">
        <LottiePlayer src={template.lottieUrl} autoplay loop className="w-full h-full" />
      </div>

      {/* Caption selector */}
      <div className="w-full space-y-2">
        <p className="text-white/50 text-xs font-bold uppercase tracking-widest">Pick a caption</p>
        <div className="grid grid-cols-1 gap-2">
          {template.captions.map((caption) => (
            <button
              key={caption}
              onClick={() => setSelectedCaption(caption)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                selectedCaption === caption
                  ? `bg-gradient-to-r ${template.gradient} border-transparent text-white shadow-lg scale-[1.02]`
                  : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20'
              }`}
            >
              {caption}
            </button>
          ))}
        </div>
      </div>

      {/* Optional name */}
      <div className="w-full space-y-1.5">
        <p className="text-white/50 text-xs font-bold uppercase tracking-widest">Who's this for? <span className="text-white/25 normal-case tracking-normal">(optional)</span></p>
        <input
          type="text"
          maxLength={30}
          placeholder="e.g. Rahul, Priya, bhai..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/25 font-semibold focus:border-white/40 focus:bg-white/12 transition-all text-sm"
        />
      </div>

      {/* Preview */}
      <div className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-center space-y-1">
        {name.trim() && <p className="text-white font-black text-base">{name.trim()}</p>}
        <p className="text-white/70 text-sm">{selectedCaption}</p>
      </div>

      {/* Share button */}
      <button
        onClick={handleShare}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20b858] active:bg-[#1a9e4d] text-white font-black text-lg shadow-lg shadow-green-500/30 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Drop it on WhatsApp 💚
      </button>
    </div>
  )
}
