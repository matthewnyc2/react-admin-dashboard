import type { Order } from './types'

export const SEED_ORDERS: Order[] = [
  { id: 'ORD-7291', customer: 'Sarah Johnson', email: 'sarah@example.com', product: 'MacBook Pro 16"', amount: 2499, status: 'completed', date: '2024-01-15' },
  { id: 'ORD-7290', customer: 'Michael Chen', email: 'mchen@example.com', product: 'iPhone 15 Pro', amount: 1199, status: 'processing', date: '2024-01-15' },
  { id: 'ORD-7289', customer: 'Emily Davis', email: 'emily.d@example.com', product: 'AirPods Max', amount: 549, status: 'shipped', date: '2024-01-14' },
  { id: 'ORD-7288', customer: 'James Wilson', email: 'jwilson@example.com', product: 'iPad Air', amount: 799, status: 'completed', date: '2024-01-14' },
  { id: 'ORD-7287', customer: 'Olivia Martinez', email: 'olivia.m@example.com', product: 'Apple Watch Ultra', amount: 899, status: 'cancelled', date: '2024-01-13' },
  { id: 'ORD-7286', customer: 'Daniel Brown', email: 'dbrown@example.com', product: 'Magic Keyboard', amount: 299, status: 'pending', date: '2024-01-13' },
  { id: 'ORD-7285', customer: 'Sophie Taylor', email: 'sophie.t@example.com', product: 'Studio Display', amount: 1599, status: 'shipped', date: '2024-01-12' },
  { id: 'ORD-7284', customer: 'Ryan Anderson', email: 'ryan.a@example.com', product: 'Mac Mini M2', amount: 699, status: 'completed', date: '2024-01-12' },
  { id: 'ORD-7283', customer: 'Isabella Thomas', email: 'ithomas@example.com', product: 'HomePod', amount: 299, status: 'processing', date: '2024-01-11' },
  { id: 'ORD-7282', customer: 'Liam Jackson', email: 'ljackson@example.com', product: 'AirTag 4-Pack', amount: 99, status: 'completed', date: '2024-01-11' },
]
