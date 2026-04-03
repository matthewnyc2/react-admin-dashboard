export interface WeeklyStats {
  name: string
  visitors: number
  pageViews: number
  bounceRate: number
}

export function loadWeeklyStats(): WeeklyStats[] {
  const stored = localStorage.getItem('admin-weekly-stats')
  if (stored) {
    try { return JSON.parse(stored) } catch { /* fall through to seed */ }
  }
  const seed: WeeklyStats[] = [
    { name: 'Mon', visitors: 1420, pageViews: 4200, bounceRate: 42 },
    { name: 'Tue', visitors: 1620, pageViews: 4800, bounceRate: 38 },
    { name: 'Wed', visitors: 1780, pageViews: 5300, bounceRate: 35 },
    { name: 'Thu', visitors: 1540, pageViews: 4600, bounceRate: 40 },
    { name: 'Fri', visitors: 1890, pageViews: 5600, bounceRate: 33 },
    { name: 'Sat', visitors: 980, pageViews: 2900, bounceRate: 48 },
    { name: 'Sun', visitors: 870, pageViews: 2600, bounceRate: 52 },
  ]
  localStorage.setItem('admin-weekly-stats', JSON.stringify(seed))
  return seed
}
