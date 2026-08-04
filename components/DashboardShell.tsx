import type { ReactNode } from 'react'

interface DashboardShellProps {
  children: ReactNode
}

export default function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="shell">
      <header className="topnav">
        <div className="brand-wrap">
          <div className="brand">House Price AI</div>
          <span className="brand-pill">Premium</span>
        </div>
        <nav>
          <a href="#prediction">Prediction</a>
          <a href="#geospatial">Geospatial</a>
          <a href="#images">Images</a>
          <a href="#analytics">Analytics</a>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}
