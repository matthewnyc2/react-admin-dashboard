export interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
  sales: number
  image: string
}

export function loadProducts(): Product[] {
  const stored = localStorage.getItem('admin-products')
  if (stored) {
    try { return JSON.parse(stored) } catch { /* fall through to seed */ }
  }
  const seed: Product[] = [
    { id: 'P001', name: 'MacBook Pro 16"', category: 'Laptops', price: 2499, stock: 45, sales: 234, image: '' },
    { id: 'P002', name: 'iPhone 15 Pro', category: 'Phones', price: 1199, stock: 128, sales: 892, image: '' },
    { id: 'P003', name: 'iPad Air', category: 'Tablets', price: 799, stock: 67, sales: 445, image: '' },
    { id: 'P004', name: 'AirPods Max', category: 'Audio', price: 549, stock: 23, sales: 312, image: '' },
    { id: 'P005', name: 'Apple Watch Ultra', category: 'Wearables', price: 899, stock: 34, sales: 198, image: '' },
    { id: 'P006', name: 'Studio Display', category: 'Displays', price: 1599, stock: 12, sales: 87, image: '' },
  ]
  localStorage.setItem('admin-products', JSON.stringify(seed))
  return seed
}
