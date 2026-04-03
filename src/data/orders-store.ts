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

export function loadOrders(): Order[] {
  const stored = localStorage.getItem('admin-orders')
  if (stored) {
    try { return JSON.parse(stored) } catch { /* fall through to seed */ }
  }
  const t = new Date()
  const d = (n: number) => {
    const x = new Date(t)
    x.setDate(x.getDate() - n)
    return x.toISOString().split('T')[0]
  }
  const seed: Order[] = [
    { id: 'ORD-7291', customer: 'Sarah Johnson', email: 'sarah@example.com', product: 'MacBook Pro 16"', amount: 2499, status: 'completed', date: d(0) },
    { id: 'ORD-7290', customer: 'Michael Chen', email: 'mchen@example.com', product: 'iPhone 15 Pro', amount: 1199, status: 'processing', date: d(0) },
    { id: 'ORD-7289', customer: 'Emily Davis', email: 'emily.d@example.com', product: 'AirPods Max', amount: 549, status: 'shipped', date: d(1) },
    { id: 'ORD-7288', customer: 'James Wilson', email: 'jwilson@example.com', product: 'iPad Air', amount: 799, status: 'completed', date: d(1) },
    { id: 'ORD-7287', customer: 'Olivia Martinez', email: 'olivia.m@example.com', product: 'Apple Watch Ultra', amount: 899, status: 'cancelled', date: d(2) },
    { id: 'ORD-7286', customer: 'Daniel Brown', email: 'dbrown@example.com', product: 'Magic Keyboard', amount: 299, status: 'pending', date: d(2) },
    { id: 'ORD-7285', customer: 'Sophie Taylor', email: 'sophie.t@example.com', product: 'Studio Display', amount: 1599, status: 'shipped', date: d(3) },
    { id: 'ORD-7284', customer: 'Ryan Anderson', email: 'ryan.a@example.com', product: 'Mac Mini M2', amount: 699, status: 'completed', date: d(3) },
    { id: 'ORD-7283', customer: 'Isabella Thomas', email: 'ithomas@example.com', product: 'HomePod', amount: 299, status: 'processing', date: d(4) },
    { id: 'ORD-7282', customer: 'Liam Jackson', email: 'ljackson@example.com', product: 'AirTag 4-Pack', amount: 99, status: 'completed', date: d(4) },
  ]
  localStorage.setItem('admin-orders', JSON.stringify(seed))
  return seed
}
