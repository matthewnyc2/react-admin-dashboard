import type { Product } from './types'
import { SEED_PRODUCTS } from './seed-products'

const KEY = 'dashboard_products'

export function loadProducts(): Product[] {
  const raw = localStorage.getItem(KEY)
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(SEED_PRODUCTS))
    return SEED_PRODUCTS
  }
  try {
    return JSON.parse(raw) as Product[]
  } catch {
    return SEED_PRODUCTS
  }
}
