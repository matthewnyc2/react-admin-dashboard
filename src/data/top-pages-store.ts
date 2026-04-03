export interface TopPage {
  page: string
  views: number
  unique: number
}

export function loadTopPages(): TopPage[] {
  const stored = localStorage.getItem('admin-top-pages')
  if (stored) {
    try { return JSON.parse(stored) } catch { /* fall through to seed */ }
  }
  const seed: TopPage[] = [
    { page: '/products/macbook-pro', views: 12483, unique: 8921 },
    { page: '/products/iphone-15', views: 10241, unique: 7832 },
    { page: '/checkout', views: 8932, unique: 6721 },
    { page: '/products/airpods', views: 7521, unique: 5432 },
    { page: '/account/settings', views: 5432, unique: 4321 },
  ]
  localStorage.setItem('admin-top-pages', JSON.stringify(seed))
  return seed
}
