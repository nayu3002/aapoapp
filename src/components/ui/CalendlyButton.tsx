'use client'

import { useEffect, useState, useCallback } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  onMouseEnter?: (e: React.MouseEvent<HTMLButtonElement>) => void
  onMouseLeave?: (e: React.MouseEvent<HTMLButtonElement>) => void
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
}

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (opts: { url: string }) => void
    }
  }
}

const CALENDLY_URL = 'https://calendly.com/aapoapp-audit-call/30min'

export default function CalendlyButton({
  children,
  className,
  style,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: Props) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    // Inject Calendly widget script + CSS once
    if (document.getElementById('calendly-script')) {
      setLoaded(true)
      return
    }
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://assets.calendly.com/assets/external/widget.css'
    document.head.appendChild(link)

    const script = document.createElement('script')
    script.id = 'calendly-script'
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    script.onload = () => setLoaded(true)
    document.body.appendChild(script)
  }, [])

  const openCalendly = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e)
      if (window.Calendly) {
        window.Calendly.initPopupWidget({ url: CALENDLY_URL })
      } else {
        window.open(CALENDLY_URL, '_blank')
      }
    },
    [onClick]
  )

  return (
    <button
      type="button"
      className={cn(className)}
      style={style}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={openCalendly}
    >
      {children}
    </button>
  )
}
