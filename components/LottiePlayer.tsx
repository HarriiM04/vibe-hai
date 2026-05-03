'use client'

import { useEffect, useRef } from 'react'

interface LottiePlayerProps {
  src: string
  autoplay?: boolean
  loop?: boolean
  className?: string
}

export default function LottiePlayer({
  src,
  autoplay = true,
  loop = true,
  className = '',
}: LottiePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<unknown>(null)

  useEffect(() => {
    if (!containerRef.current) return
    let cancelled = false

    const init = async () => {
      const { DotLottie } = await import('@lottiefiles/dotlottie-web')
      if (cancelled || !containerRef.current) return

      const canvas = document.createElement('canvas')
      canvas.style.width = '100%'
      canvas.style.height = '100%'
      containerRef.current.innerHTML = ''
      containerRef.current.appendChild(canvas)

      playerRef.current = new DotLottie({
        canvas,
        src,
        autoplay,
        loop,
      })
    }

    init()

    return () => {
      cancelled = true
      if (playerRef.current) {
        ;(playerRef.current as { destroy: () => void }).destroy?.()
        playerRef.current = null
      }
    }
  }, [src, autoplay, loop])

  return <div ref={containerRef} className={`relative ${className}`} />
}
