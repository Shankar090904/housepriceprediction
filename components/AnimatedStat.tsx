"use client"

import { useEffect, useRef, useState } from 'react'

interface AnimatedStatProps {
  label: string
  target: number
  caption: string
  prefix?: string
  suffix?: string
  decimals?: number
}

function formatValue(value: number, decimals = 0) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

export default function AnimatedStat({
  label,
  target,
  caption,
  prefix = '',
  suffix = '',
  decimals = 0,
}: AnimatedStatProps) {
  const [value, setValue] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const statRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!statRef.current) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.35 }
    )

    observer.observe(statRef.current)
    return () => observer.disconnect()
  }, [hasAnimated])

  useEffect(() => {
    if (!hasAnimated) {
      return
    }

    let frame = 0
    const duration = 1300
    const startTime = performance.now()

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      setValue(Number((target * progress).toFixed(decimals)))

      if (progress < 1) {
        frame = requestAnimationFrame(animate)
      }
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [target, decimals, hasAnimated])

  return (
    <article className="analytics-metric">
      <strong>{`${prefix}${formatValue(value, decimals)}${suffix}`}</strong>
      <span>{label}</span>
      <p>{caption}</p>
    </article>
  )
}
