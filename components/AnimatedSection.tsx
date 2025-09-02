'use client'

import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { ReactNode } from 'react'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  animation?: 'fadeInUp' | 'slideInLeft' | 'slideInRight' | 'bounceIn' | 'zoomIn'
  delay?: number
}

export function AnimatedSection({ 
  children, 
  className = '', 
  animation = 'fadeInUp',
  delay = 0 
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`
        ${className}
        ${isVisible ? `animate-${animation}` : 'opacity-0'}
        ${delay > 0 ? `animation-delay-${delay}` : ''}
      `}
      style={{ animationDelay: delay > 0 ? `${delay}ms` : undefined }}
    >
      {children}
    </div>
  )
}
