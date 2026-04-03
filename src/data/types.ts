export type OrderStatus = 'completed' | 'processing' | 'shipped' | 'cancelled' | 'pending'

export interface Order {
  id: string
  customer: string
  email: string
  product: string
  amount: number
  status: OrderStatus
  date: string
}

export interface User {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive'
  lastActive: string
  avatar: string
}

export interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
  sales: number
  image: string
}

export interface KPICard {
  title: string
  value: string
  change: number
  icon: string
  description: string
}

export interface RevenueDataPoint {
  month: string
  revenue: number
  orders: number
}

export interface AnalyticsDataPoint {
  name: string
  visitors: number
  pageViews: number
  bounceRate: number
}

export interface TopPage {
  page: string
  views: number
  unique: number
}

export interface TrafficSource {
  source: string
  percentage: number
  color: string
}
