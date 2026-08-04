import { NextRequest, NextResponse } from 'next/server'

const toNumber = (value: unknown) => {
  if (typeof value === 'number') return value
  if (typeof value === 'string' && value.trim().length > 0) {
    const parsed = Number(value)
    return Number.isNaN(parsed) ? null : parsed
  }
  return null
}

const validateField = (value: unknown, min = 0, max = Number.MAX_SAFE_INTEGER) => {
  const number = toNumber(value)
  return typeof number === 'number' && number >= min && number <= max ? number : null
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const area = validateField((body as any).area, 100, 20000)
  const bedrooms = validateField((body as any).bedrooms, 1, 20)
  const bathrooms = validateField((body as any).bathrooms, 1, 10)
  const floorNumber = validateField((body as any).floorNumber, 1, 100)
  const age = validateField((body as any).age, 0, 200)
  const locationScore = validateField((body as any).locationScore, 1, 10)
  const amenitiesScore = validateField((body as any).amenitiesScore, 1, 10)
  const energyRating = validateField((body as any).energyRating, 1, 10)

  if ([area, bedrooms, bathrooms, floorNumber, age, locationScore, amenitiesScore, energyRating].some((value) => value === null)) {
    return NextResponse.json({ error: 'One or more fields are invalid' }, { status: 400 })
  }

  const baseValue =
    area! * 2200 +
    bedrooms! * 28000 +
    bathrooms! * 18000 +
    floorNumber! * 1300 +
    locationScore! * 26000 +
    amenitiesScore! * 13000 +
    energyRating! * 11000 -
    age! * 900

  const trendAdjustment = 1 + Math.min(0.15, Math.max(-0.05, (locationScore! + amenitiesScore! - 10) * 0.01))
  const estimatedPrice = Math.max(12000, Math.round(baseValue * trendAdjustment / 1000) * 1000)

  const confidence = Math.min(98, Math.max(60, 45 + Math.round((locationScore! + amenitiesScore! + energyRating!) * 3)))

  const factors = [
    `Area impact: ${Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(area! * 2200)}`,
    `Bedrooms impact: ${Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(bedrooms! * 28000)}`,
    `Bathrooms impact: ${Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(bathrooms! * 18000)}`,
    `Location score impact: ${Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(locationScore! * 26000)}`,
  ]

  return NextResponse.json({ price: estimatedPrice, confidence, factors, source: 'model' })
}
