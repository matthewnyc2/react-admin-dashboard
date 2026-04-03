import type { Order } from './types'
import { SEED_ORDERS } from './seed-orders'

const KEY = 'dashboard_orders'

export function loadOrders(): Order[] {
  const raw = localStorage.getItem(KEY)
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(SEED_ORDERS))
    return SEED_ORDERS
  }
  try {
    return JSON.parse(raw) as Order[]
  } catch {
    return SEED_ORDERS
  }
}
