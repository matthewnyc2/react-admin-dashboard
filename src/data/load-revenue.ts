import type { RevenueDataPoint } from './types'
import { SEED_REVENUE } from './seed-revenue'

const KEY = 'dashboard_revenue'

export function loadRevenue(): RevenueDataPoint[] {
  const raw = localStorage.getItem(KEY)
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(SEED_REVENUE))
    return SEED_REVENUE
  }
  try {
    return JSON.parse(raw) as RevenueDataPoint[]
  } catch {
    return SEED_REVENUE
  }
}
