import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface CardProps {
  children: React.ReactNode
  className?: string
  hoverLift?: boolean
  glowBlue?: boolean
  delay?: number
}

export default function Card({ children, className, hoverLift = true, glowBlue = false, delay = 0 }: CardProps) {
  return (
    <motion.div
      className={cn(
        'relative rounded-2xl border p-7 transition-colors duration-200',
        glowBlue
          ? 'bg-[#1E293B] border-[#2563EB]/25'
          : 'bg-[#1E293B] border-white/[0.07]',
        hoverLift && 'hover:border-white/[0.14] hover:bg-[#263347]',
        className
      )}
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 20 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={hoverLift ? { y: -4 } : undefined}
    >
      {children}
    </motion.div>
  )
}
