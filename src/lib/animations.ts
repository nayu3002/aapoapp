import { Variants } from 'framer-motion'

export const fadeUp: Variants = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } as never,
}

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.45, ease: 'easeOut' } as never,
}

export const staggerContainer: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.09 } } as never,
}

export const staggerWord: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.035 } } as never,
}

export const slideInLeft: Variants = {
  initial: { opacity: 0, x: -24 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } as never,
}

export const wordReveal: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export const cardHover = {
  whileHover: { y: -4 },
  transition: { duration: 0.2 },
}

export const viewportConfig = {
  once: true,
  margin: '-80px',
}
