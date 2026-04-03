export interface RevenueDataPoint {
  month: string
  revenue: number
  orders: number
}

export function loadRevenue(): RevenueDataPoint[] {
  const stored = localStorage.getItem('admin-revenue')
  if (stored) {
    try { return JSON.parse(stored) } catch { /* fall through to seed */ }
  }
  const seed: RevenueDataPoint[] = [
    { month: 'Jan', revenue: 28500, orders: 245 },
    { month: 'Feb', revenue: 31200, orders: 268 },
    { month: 'Mar', revenue: 29800, orders: 252 },
    { month: 'Apr', revenue: 35400, orders: 301 },
    { month: 'May', revenue: 38900, orders: 334 },
    { month: 'Jun', revenue: 36200, orders: 312 },
    { month: 'Jul', revenue: 41500, orders: 356 },
    { month: 'Aug', revenue: 39800, orders: 341 },
    { month: 'Sep', revenue: 43200, orders: 372 },
    { month: 'Oct', revenue: 45600, orders: 389 },
    { month: 'Nov', revenue: 47100, orders: 403 },
    { month: 'Dec', revenue: 48295, orders: 412 },
  ]
  localStorage.setItem('admin-revenue', JSON.stringify(seed))
  return seed
}
