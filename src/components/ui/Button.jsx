import React from 'react'
import { motion } from 'framer-motion'

const VARIANTS = {
  primary:
    'bg-focusamber-500 text-midnight-950 hover:bg-focusamber-400 shadow-amber-glow font-semibold',
  ghost:
    'bg-transparent border border-white/10 text-current hover:bg-white/5 dark:hover:bg-white/5',
  subtle:
    'bg-white/5 dark:bg-white/5 text-current hover:bg-white/10 border border-white/10',
  danger:
    'bg-transparent border border-red-400/30 text-red-400 hover:bg-red-400/10',
}

const SIZES = {
  sm: 'text-xs px-3 py-1.5 gap-1.5',
  md: 'text-sm px-4 py-2.5 gap-2',
  lg: 'text-base px-6 py-3 gap-2.5',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  as: Component = 'button',
  ...props
}) {
  const MotionComponent = motion[Component] || motion.button
  return (
    <MotionComponent
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`inline-flex items-center justify-center rounded-xl transition-colors duration-200 disabled:opacity-40 disabled:pointer-events-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {Icon && <Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} strokeWidth={2.25} />}
      {children}
    </MotionComponent>
  )
}
