import DashboardShell from '@/components/DashboardShell'
import FeatureCard from '@/components/FeatureCard'
import PricePredictor from '@/components/PricePredictor'
import AnimatedStat from '@/components/AnimatedStat'
import AnalyticsChart from '@/components/AnalyticsChart'

const features = [
  { title: 'Price Prediction', description: 'Estimate house value from multi-source data using ensemble models.' },
  { title: 'Geospatial Intelligence', description: 'Analyze location, amenities, hazards, and accessibility.' },
  { title: 'Image Quality Scoring', description: 'Upload property photos to derive interior and exterior ratings.' },
  { title: 'Explainable AI', description: 'Show the key price drivers with SHAP-style analysis.' },
  { title: 'Investment Score', description: 'Compute rental yield, ROI and future forecast metrics.' },
  { title: 'Risk Insights', description: 'Report crime, flood, pollution and market vulnerability.' },
]

const insights = [
  {
    title: 'Market pulse',
    description: 'Track pricing trends, demand, and inventory indicators for your chosen neighborhood.',
  },
  {
    title: 'Investment readiness',
    description: 'Understand rental yield, occupancy outlook, and long-term ROI potential at a glance.',
  },
  {
    title: 'Location health',
    description: 'Measure crime, flood risk, air quality, and transit access across the area.',
  },
]

const imageInsights = [
  {
    title: 'Interior score',
    value: '8.9 / 10',
    description: 'Staging, lighting and finish detail for a luxury listing.',
  },
  {
    title: 'Exterior score',
    value: '9.2 / 10',
    description: 'Facade condition, curb appeal, and outdoor presentation.',
  },
  {
    title: 'Virtual staging',
    value: '92%',
    description: 'Staging readiness for high-conversion listing imagery.',
  },
  {
    title: 'Photo clarity',
    value: '96%',
    description: 'Sharpness, exposure balance, and visual storytelling quality.',
  },
]

const analyticsMetrics = [
  { label: 'Demand growth', target: 18, suffix: '%', caption: 'Last 30 days' },
  { label: 'Price momentum', target: 12, suffix: '%', caption: 'Quarterly CPI adjusted' },
  { label: 'Rent yield', target: 7.8, suffix: '%', decimals: 1, caption: 'Expected annual cashflow' },
  { label: 'Listing velocity', target: 34, suffix: ' days', caption: 'Time to close in your market' },
]

export default function Home() {
  return (
    <DashboardShell>
      <section className="hero hero--dark">
        <div className="hero-glow hero-glow--red" />
        <div className="hero-copy">
          <span className="eyebrow">AI Real Estate Intelligence</span>
          <h1>Predict house price, risk, and ROI with a luxury dashboard experience.</h1>
          <p>
            Designed for buyers and investors who want a stunning, easy-to-read valuation interface with premium visuals.
          </p>

          <div className="hero-buttons">
            <a href="#prediction" className="button primary">Estimate Price Now</a>
            <a href="#geospatial" className="button secondary">Explore Insights</a>
          </div>

          <div className="hero-metrics">
            <div>
              <strong>96%</strong>
              <span>Location confidence</span>
            </div>
            <div>
              <strong>4.8/5</strong>
              <span>Investment score</span>
            </div>
            <div>
              <strong>72</strong>
              <span>Features analyzed</span>
            </div>
          </div>

          <div className="hero-highlights">
            <article className="highlight-card">
              <strong>A+</strong>
              <span>Top-rated area</span>
            </article>
            <article className="highlight-card">
              <strong>18%</strong>
              <span>Estimated growth</span>
            </article>
            <article className="highlight-card">
              <strong>92%</strong>
              <span>Rental demand</span>
            </article>
          </div>
        </div>

        <div className="hero-panel hero-panel--image">
          <div className="hero-image-wrap">
            <img src="/house-hero.svg" alt="Modern house illustration" />
          </div>

          <div className="hero-card hero-card--dark">
            <span>Property snapshot</span>
            <h2>$1.2M</h2>
            <p>Premium 3BHK home with excellent energy efficiency and strong resale potential.</p>
          </div>

          <div className="hero-data-grid hero-data-grid--dark">
            <div>
              <strong>Location</strong>
              <span>Downtown CBD</span>
            </div>
            <div>
              <strong>Risk</strong>
              <span>Low flood / Medium crime</span>
            </div>
            <div>
              <strong>ROI</strong>
              <span>9.2%</span>
            </div>
            <div>
              <strong>Energy</strong>
              <span>A+</span>
            </div>
          </div>
        </div>
      </section>

      <section className="insights-grid" id="geospatial">
        {insights.map((insight) => (
          <article className="insight-card" key={insight.title}>
            <h3>{insight.title}</h3>
            <p>{insight.description}</p>
          </article>
        ))}
      </section>

      <section className="image-grid" id="images">
        <div className="section-header">
          <span>Visual intelligence</span>
          <h2>Image scoring and presentation metrics that make every listing shine.</h2>
        </div>

        <div className="image-card-grid">
          {imageInsights.map((item) => (
            <article className="image-card" key={item.title}>
              <span>{item.title}</span>
              <strong>{item.value}</strong>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="analytics-panel" id="analytics">
        <div className="analytics-overview">
          <div>
            <span>Data analytics</span>
            <h2>Market signals, pricing momentum, and ROI intelligence in one place.</h2>
          </div>

          <div className="analytics-stats">
            {analyticsMetrics.map((metric) => (
              <AnimatedStat
                key={metric.label}
                label={metric.label}
                target={metric.target}
                suffix={metric.suffix}
                decimals={metric.decimals}
                caption={metric.caption}
              />
            ))}
          </div>
        </div>

        <div className="analytics-details">
          <article className="analytics-card">
            <h3>Price momentum</h3>
            <p>Demand is rising steadily in premium urban neighborhoods, making price forecasts more optimistic for the year ahead.</p>
          </article>
          <article className="analytics-card">
            <h3>Risk signal</h3>
            <p>Flood and crime risk remain low for high-value properties, while transit access is the main differentiator for price premiums.</p>
          </article>
          <AnalyticsChart />
        </div>
      </section>

      <PricePredictor />

      <section className="feature-grid">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </section>
    </DashboardShell>
  )
}
