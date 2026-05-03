'use client'

import Link from 'next/link'
import type { Template } from '@/data/templates'
import LottiePlayer from './LottiePlayer'

export default function TemplateCard({ template }: { template: Template }) {
  return (
    <Link
      href={`/create/${template.id}`}
      id={`card-${template.id}`}
      className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:border-white/25 active:scale-[0.97]"
    >
      {/* Gradient bg */}
      <div className={`absolute inset-0 bg-gradient-to-br ${template.gradient} opacity-15 group-hover:opacity-30 transition-opacity duration-300`} />

      {/* Animation */}
      <div className="relative z-10 w-full aspect-square p-3">
        <LottiePlayer src={template.lottieUrl} autoplay loop className="w-full h-full" />
      </div>

      {/* Info */}
      <div className="relative z-10 px-3 pb-3 space-y-1.5">
        <div className="flex items-center gap-1.5">
          <span className="text-xl">{template.emoji}</span>
          <span className="text-white font-black text-sm">{template.label}</span>
        </div>
        {/* Sample caption */}
        <p className="text-white/45 text-xs leading-snug line-clamp-2">
          "{template.captions[0]}"
        </p>
        {/* CTA chip */}
        <div className={`inline-flex text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${template.gradient} text-white mt-1`}>
          Tap to create →
        </div>
      </div>
    </Link>
  )
}
