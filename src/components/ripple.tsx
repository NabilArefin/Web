'use client'

import { useCallback, useRef } from 'react'

interface RippleProps {
  children: React.ReactNode
  className?: string
  color?: string
  duration?: number
}

export default function Ripple({
  children,
  className = '',
  color = 'rgba(255, 255, 255, 0.15)',
  duration = 600,
}: RippleProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const container = containerRef.current
      if (!container) return
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return
      }

      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const maxDim = Math.max(rect.width, rect.height)

      const ripple = document.createElement('span')
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: ${color};
        width: ${maxDim * 2}px;
        height: ${maxDim * 2}px;
        left: ${x - maxDim}px;
        top: ${y - maxDim}px;
        transform: scale(0);
        opacity: 1;
        pointer-events: none;
        animation: rippleAnim ${duration}ms cubic-bezier(0.23, 1, 0.32, 1) forwards;
      `
      container.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, duration)
    },
    [color, duration]
  )

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  )
}
