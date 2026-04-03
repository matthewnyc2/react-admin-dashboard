import type { AnalyticsDataPoint, TopPage, TrafficSource } from './types'

export const SEED_ANALYTICS: AnalyticsDataPoint[] = [
  { name: 'Mon', visitors: 1420, pageViews: 4200, bounceRate: 42 },
  { name: 'Tue', visitors: 1620, pageViews: 4800, bounceRate: 38 },
  { name: 'Wed', visitors: 1780, pageViews: 5300, bounceRate: 35 },
  { name: 'Thu', visitors: 1540, pageViews: 4600, bounceRate: 40 },
  { name: 'Fri', visitors: 1890, pageViews: 5600, bounceRate: 33 },
  { name: 'Sat', visitors: 980, pageViews: 2900, bounceRate: 48 },
  { name: 'Sun', visitors: 870, pageViews: 2600, bounceRate: 52 },
]

export const SEED_TOP_PAGES: TopPage[] = [
  { page: '/products/macbook-pro', views: 12483, unique: 8921 },
  { page: '/products/iphone-15', views: 10241, unique: 7832 },
  { page: '/checkout', views: 8932, unique: 6721 },
  { page: '/products/airpods', views: 7521, unique: 5432 },
  { page: '/account/settings', views: 5432, unique: 4321 },
]

export const SEED_TRAFFIC_SOURCES: TrafficSource[] = [
  { source: 'Organic Search', percentage: 42, color: 'var(--color-chart-1)' },
  { source: 'Direct', percentage: 28, color: 'var(--color-chart-2)' },
  { source: 'Social Media', percentage: 18, color: 'var(--color-chart-3)' },
  { source: 'Referral', percentage: 8, color: 'var(--color-chart-4)' },
  { source: 'Email', percentage: 4, color: 'var(--color-chart-5)' },
]
