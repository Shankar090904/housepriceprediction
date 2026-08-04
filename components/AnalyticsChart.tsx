"use client"

import { useEffect, useRef, useState } from 'react'

export default function AnalyticsChart() {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.35 }
    )

    observer.observe(chartRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <article className="analytics-chart-card" ref={chartRef}>
      <span>Market trend</span>
      <div className="chart-grid">
        <div className={`chart-line ${isVisible ? 'chart-line--active' : ''}`} />
        <div className="chart-step">Q1</div>
        <div className="chart-step">Q2</div>
        <div className="chart-step">Q3</div>
        <div className="chart-step">Q4</div>
      </div>
      <p>Projected momentum is strongest in Q4, driven by premium listings and low inventory.</p>
    </article>
  )
}
