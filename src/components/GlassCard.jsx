import React from 'react'
import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', hoverEffect = true, onClick }) {
  const CardComponent = onClick ? motion.button : motion.div

  const hoverProps = hoverEffect
    ? {
        whileHover: { y: -4, borderColor: 'rgba(212, 175, 55, 0.35)', boxShadow: '0px 20px 40px rgba(212, 175, 55, 0.08)' },
        transition: { type: 'spring', stiffness: 300, damping: 20 }
      }
    : {}

  return (
    <CardComponent
      onClick={onClick}
      {...hoverProps}
      className={`glass-panel rounded-xl text-left transition-colors duration-300 ${className}`}
    >
      {children}
    </CardComponent>
  )
}
