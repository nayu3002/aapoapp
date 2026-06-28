import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  variant?: 'accent' | 'blue' | 'muted'
}

export default function Badge({ children, className, variant = 'accent' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium tracking-[0.1em] uppercase',
        variant === 'accent' && 'border border-[#7EF0A2]/30 bg-[#7EF0A2]/[0.08] text-[#7EF0A2]',
        variant === 'blue' && 'border border-[#2563EB]/30 bg-[#2563EB]/[0.08] text-[#93C5FD]',
        variant === 'muted' && 'border border-white/[0.08] bg-transparent text-[#64748B]',
        className
      )}
    >
      {children}
    </span>
  )
}
