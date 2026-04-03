import type { AnalyticsDataPoint, TopPage, TrafficSource } from './types'
import { SEED_ANALYTICS, SEED_TOP_PAGES, SEED_TRAFFIC_SOURCES } from './seed-analytics'

const A_KEY = 'dashboard_analytics'
const P_KEY = 'dashboard_top_pages'
const S_KEY = 'dashboard_traffic_sources'

export function loadAnalytics(): {
  analytics: AnalyticsDataPoint[]
  topPages: TopPage[]
  trafficSources: TrafficSource[]
} {
  let analytics: AnalyticsDataPoint[] = SEED_ANALYTICS
  let topPages: TopPage[] = SEED_TOP_PAGES
  let trafficSources: TrafficSource[] = SEED_TRAFFIC_SOURCES

  const rawA = localStorage.getItem(A_KEY)
  if (rawA) {
    try { analytics = JSON.parse(rawA) } catch { /* use seed */ }
  } else {
    localStorage.setItem(A_KEY, JSON.stringify(SEED_ANALYTICS))
  }

  const rawP = localStorage.getItem(P_KEY)
  if (rawP) {
    try { topPages = JSON.parse(rawP) } catch { /* use seed */ }
  } else {
    localStorage.setItem(P_KEY, JSON.stringify(SEED_TOP_PAGES))
  }

  const rawS = localStorage.getItem(S_KEY)
  if (rawS) {
    try { trafficSources = JSON.parse(rawS) } catch { /* use seed */ }
  } else {
    localStorage.setItem(S_KEY, JSON.stringify(SEED_TRAFFIC_SOURCES))
  }

  return { analytics, topPages, trafficSources }
}
