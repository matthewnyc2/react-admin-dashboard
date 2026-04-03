export interface TrafficSource {
  source: string
  percentage: number
  color: string
}

export function loadTrafficSources(): TrafficSource[] {
  const stored = localStorage.getItem('admin-traffic-sources')
  if (stored) {
    try { return JSON.parse(stored) } catch { /* fall through to seed */ }
  }
  const seed: TrafficSource[] = [
    { source: 'Organic Search', percentage: 42, color: 'var(--color-chart-1)' },
    { source: 'Direct', percentage: 28, color: 'var(--color-chart-2)' },
    { source: 'Social Media', percentage: 18, color: 'var(--color-chart-3)' },
    { source: 'Referral', percentage: 8, color: 'var(--color-chart-4)' },
    { source: 'Email', percentage: 4, color: 'var(--color-chart-5)' },
  ]
  localStorage.setItem('admin-traffic-sources', JSON.stringify(seed))
  return seed
}
