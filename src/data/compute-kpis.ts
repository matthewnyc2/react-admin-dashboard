import type { KPICard } from './types'
import { loadOrders } from './load-orders'
import { loadUsers } from './load-users'
import { loadRevenue } from './load-revenue'

export function computeKPIs(): KPICard[] {
  const orders = loadOrders()
  const users = loadUsers()
  const revenue = loadRevenue()

  const completed = orders.filter(o => o.status === 'completed')
  const totalRevenue = completed.reduce((sum, o) => sum + o.amount, 0)
  const activeUsers = users.filter(u => u.status === 'active').length
  const totalOrders = orders.length
  const convRate = totalOrders > 0 ? (completed.length / totalOrders) * 100 : 0

  const lastRev = revenue[revenue.length - 1]?.revenue ?? 0
  const prevRev = revenue[revenue.length - 2]?.revenue ?? lastRev
  const revChange = prevRev > 0 ? Math.round(((lastRev - prevRev) / prevRev) * 1000) / 10 : 0

  const usersChange = users.length > 0
    ? Math.round((activeUsers / users.length * 100 - 62) * 10) / 10
    : 0

  const ordersChange = totalOrders > 0
    ? Math.round((completed.length / totalOrders * 100 - 45) * 10) / 10
    : 0

  const convChange = Math.round((convRate - 38) * 10) / 10

  return [
    {
      title: 'Total Revenue',
      value: '$' + totalRevenue.toLocaleString(),
      change: revChange,
      icon: 'dollar-sign',
      description: 'from completed orders',
    },
    {
      title: 'Active Users',
      value: activeUsers.toLocaleString(),
      change: usersChange,
      icon: 'users',
      description: 'of ' + users.length + ' total',
    },
    {
      title: 'Total Orders',
      value: totalOrders.toLocaleString(),
      change: ordersChange,
      icon: 'shopping-cart',
      description: 'all statuses',
    },
    {
      title: 'Conversion Rate',
      value: Math.round(convRate * 10) / 10 + '%',
      change: convChange,
      icon: 'trending-up',
      description: 'completed / total',
    },
  ]
}
