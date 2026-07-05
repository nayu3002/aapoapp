'use client'

import { PopupButton } from 'react-calendly'

interface Props {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  onMouseEnter?: (e: React.MouseEvent<HTMLElement>) => void
  onMouseLeave?: (e: React.MouseEvent<HTMLElement>) => void
}

export default function CalendlyButton({ children, className, style, onMouseEnter, onMouseLeave }: Props) {
  return (
    <span 
      className={className} 
      style={style} 
      onMouseEnter={onMouseEnter} 
      onMouseLeave={onMouseLeave}
    >
      <PopupButton
        url="https://calendly.com/aapoapp-audit-call/30min"
        rootElement={typeof document !== 'undefined' ? document.body : undefined!}
        text={typeof children === 'string' ? children : ""}
        styles={{ 
          background: 'none', 
          border: 'none', 
          padding: 0, 
          font: 'inherit', 
          color: 'inherit', 
          cursor: 'inherit', 
          width: '100%', 
          height: '100%', 
          textAlign: 'inherit' 
        }}
      />
    </span>
  )
}
