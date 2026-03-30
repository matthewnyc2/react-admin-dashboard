export interface KPICard {
  title: string
  value: string
  change: number
  icon: string
  description: string
}

export const kpiCards: KPICard[] = [
  {
    title: 'Total Revenue',
    value: '$48,295',
    change: 12.5,
    icon: 'dollar-sign',
    description: 'vs last month',
  },
  {
    title: 'Active Users',
    value: '2,847',
    change: 8.2,
    icon: 'users',
    description: 'vs last month',
  },
  {
    title: 'Orders Today',
    value: '384',
    change: -3.1,
    icon: 'shopping-cart',
    description: 'vs yesterday',
  },
  {
    title: 'Conversion Rate',
    value: '3.24%',
    change: 1.8,
    icon: 'trending-up',
    description: 'vs last week',
  },
]

export interface RevenueDataPoint {
  month: string
  revenue: number
  orders: number
}

export const revenueData: RevenueDataPoint[] = [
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

export const recentOrders: Order[] = [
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

export interface User {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive'
  lastActive: string
  avatar: string
}

export const users: User[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Admin', status: 'active', lastActive: '2 min ago', avatar: 'SJ' },
  { id: '2', name: 'Michael Chen', email: 'mchen@example.com', role: 'Editor', status: 'active', lastActive: '5 min ago', avatar: 'MC' },
  { id: '3', name: 'Emily Davis', email: 'emily.d@example.com', role: 'Viewer', status: 'active', lastActive: '1 hr ago', avatar: 'ED' },
  { id: '4', name: 'James Wilson', email: 'jwilson@example.com', role: 'Editor', status: 'inactive', lastActive: '2 days ago', avatar: 'JW' },
  { id: '5', name: 'Olivia Martinez', email: 'olivia.m@example.com', role: 'Admin', status: 'active', lastActive: '15 min ago', avatar: 'OM' },
  { id: '6', name: 'Daniel Brown', email: 'dbrown@example.com', role: 'Viewer', status: 'active', lastActive: '30 min ago', avatar: 'DB' },
  { id: '7', name: 'Sophie Taylor', email: 'sophie.t@example.com', role: 'Editor', status: 'inactive', lastActive: '1 week ago', avatar: 'ST' },
  { id: '8', name: 'Ryan Anderson', email: 'ryan.a@example.com', role: 'Viewer', status: 'active', lastActive: '3 hr ago', avatar: 'RA' },
]

export interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
  sales: number
  image: string
}

export const products: Product[] = [
  { id: 'P001', name: 'MacBook Pro 16"', category: 'Laptops', price: 2499, stock: 45, sales: 234, image: '' },
  { id: 'P002', name: 'iPhone 15 Pro', category: 'Phones', price: 1199, stock: 128, sales: 892, image: '' },
  { id: 'P003', name: 'iPad Air', category: 'Tablets', price: 799, stock: 67, sales: 445, image: '' },
  { id: 'P004', name: 'AirPods Max', category: 'Audio', price: 549, stock: 23, sales: 312, image: '' },
  { id: 'P005', name: 'Apple Watch Ultra', category: 'Wearables', price: 899, stock: 34, sales: 198, image: '' },
  { id: 'P006', name: 'Studio Display', category: 'Displays', price: 1599, stock: 12, sales: 87, image: '' },
]

export interface AnalyticsDataPoint {
  name: string
  visitors: number
  pageViews: number
  bounceRate: number
}

export const analyticsData: AnalyticsDataPoint[] = [
  { name: 'Mon', visitors: 1420, pageViews: 4200, bounceRate: 42 },
  { name: 'Tue', visitors: 1620, pageViews: 4800, bounceRate: 38 },
  { name: 'Wed', visitors: 1780, pageViews: 5300, bounceRate: 35 },
  { name: 'Thu', visitors: 1540, pageViews: 4600, bounceRate: 40 },
  { name: 'Fri', visitors: 1890, pageViews: 5600, bounceRate: 33 },
  { name: 'Sat', visitors: 980, pageViews: 2900, bounceRate: 48 },
  { name: 'Sun', visitors: 870, pageViews: 2600, bounceRate: 52 },
]

export const topPages = [
  { page: '/products/macbook-pro', views: 12483, unique: 8921 },
  { page: '/products/iphone-15', views: 10241, unique: 7832 },
  { page: '/checkout', views: 8932, unique: 6721 },
  { page: '/products/airpods', views: 7521, unique: 5432 },
  { page: '/account/settings', views: 5432, unique: 4321 },
]

export const trafficSources = [
  { source: 'Organic Search', percentage: 42, color: 'var(--color-chart-1)' },
  { source: 'Direct', percentage: 28, color: 'var(--color-chart-2)' },
  { source: 'Social Media', percentage: 18, color: 'var(--color-chart-3)' },
  { source: 'Referral', percentage: 8, color: 'var(--color-chart-4)' },
  { source: 'Email', percentage: 4, color: 'var(--color-chart-5)' },
]
