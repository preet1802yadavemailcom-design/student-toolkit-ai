import React from 'react'
import { motion } from 'framer-motion'

export default function GlassPanel({
  children,
  className = '',
  as: Component = 'div',
  strong = false,
  animate = true,
  ...props
}) {
  const MotionComponent = motion[Component] || motion.div
  const base = strong ? 'glass-strong' : 'glass'

  if (!animate) {
    return (
      <Component className={`${base} rounded-2xl ${className}`} {...props}>
        {children}
      </Component>
    )
  }

  return (
    <MotionComponent
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${base} rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </MotionComponent>
  )
}
