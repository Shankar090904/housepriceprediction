"use client"

import { useState } from 'react'

const initialFormState = {
  area: 1200,
  bedrooms: 3,
  bathrooms: 2,
  floorNumber: 5,
  age: 10,
  locationScore: 7,
  amenitiesScore: 6,
  energyRating: 7,
}

interface PredictionResponse {
  price: number
  confidence: number
  factors: string[]
  source: string
}

export default function PricePredictor() {
  const [form, setForm] = useState(initialFormState)
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (key: keyof typeof initialFormState, value: number) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const handlePredict = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = (await response.json()) as PredictionResponse | { error: string }

      if (!response.ok || 'error' in data) {
        setError('Prediction failed. Please check your inputs.')
        setPrediction(null)
      } else {
        setPrediction(data)
      }
    } catch (err) {
      setError('Unable to reach the prediction service.')
      setPrediction(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="prediction-panel" id="prediction">
      <div className="prediction-form">
        <h2>Estimate Your House Price</h2>
        <p>Enter the property details and get an instant price estimate.</p>

        <div className="grid-two">
          <label>
            Area (sqft)
            <input
              type="number"
              value={form.area}
              min={200}
              onChange={(event) => handleChange('area', Number(event.target.value))}
            />
          </label>

          <label>
            Bedrooms
            <input
              type="number"
              value={form.bedrooms}
              min={1}
              onChange={(event) => handleChange('bedrooms', Number(event.target.value))}
            />
          </label>

          <label>
            Bathrooms
            <input
              type="number"
              value={form.bathrooms}
              min={1}
              onChange={(event) => handleChange('bathrooms', Number(event.target.value))}
            />
          </label>

          <label>
            Floor Number
            <input
              type="number"
              value={form.floorNumber}
              min={1}
              onChange={(event) => handleChange('floorNumber', Number(event.target.value))}
            />
          </label>

          <label>
            Property Age (years)
            <input
              type="number"
              value={form.age}
              min={0}
              onChange={(event) => handleChange('age', Number(event.target.value))}
            />
          </label>

          <label>
            Location Score (1-10)
            <input
              type="number"
              value={form.locationScore}
              min={1}
              max={10}
              onChange={(event) => handleChange('locationScore', Number(event.target.value))}
            />
          </label>

          <label>
            Amenities Score (1-10)
            <input
              type="number"
              value={form.amenitiesScore}
              min={1}
              max={10}
              onChange={(event) => handleChange('amenitiesScore', Number(event.target.value))}
            />
          </label>

          <label>
            Energy Rating (1-10)
            <input
              type="number"
              value={form.energyRating}
              min={1}
              max={10}
              onChange={(event) => handleChange('energyRating', Number(event.target.value))}
            />
          </label>
        </div>

        <button type="button" onClick={handlePredict} disabled={loading} className="predict-button">
          {loading ? 'Predicting…' : 'Get Price Estimate'}
        </button>
        {error ? <p className="error-message">{error}</p> : null}
      </div>

      <div className="prediction-summary">
        <h3>Estimated Price</h3>
        <div className="price-output">
          {prediction
            ? Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(prediction.price)
            : '$0'}
        </div>
        <p>Confidence: {prediction ? `${prediction.confidence}%` : '—'}</p>

        <div className="factor-list">
          <h4>Key factors</h4>
          <ul>
            {prediction?.factors.map((factor) => (
              <li key={factor}>{factor}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

