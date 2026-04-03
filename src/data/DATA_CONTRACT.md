# Data Contract — React Admin Dashboard

## Persistence Source
**localStorage** (browser-native, no backend required).  
Key prefix: `admin-*`  
All reads: JSON.parse(localStorage.getItem(key))  
All writes: localStorage.setItem(key, JSON.stringify(data))  
On first load (key absent or parse error): seed with realistic initial data, persist, return.

## Data Model

### KPICard (computed — not stored directly)
Derived at render time from Orders + Users stored data.
```
{ title: string, value: string, change: number, icon: string, description: string }
```
- **Total Revenue**: sum of completed order amounts in current calendar month
- **Active Users**: count of users where status === 'active'
- **Orders Today**: count of orders where date === today (ISO YYYY-MM-DD)
- **Conversion Rate**: (completed orders / total orders) * 100, formatted as "X.X%"
- `change`: percent change vs prior period; 0 when prior period is empty

### Order
```
{ id: string, customer: string, email: string, product: string,
  amount: number, status: OrderStatus, date: string }
```
- `id`: "ORD-NNNN" format
- `status`: 'completed' | 'processing' | 'shipped' | 'cancelled' | 'pending'
- `date`: ISO date string YYYY-MM-DD (today-relative when seeded)
- Storage key: `admin-orders`
- Seed: 10 orders, dates spanning last 5 days

### User
```
{ id: string, name: string, email: string, role: string,
  status: 'active' | 'inactive', lastActive: string, avatar: string }
```
- `role`: 'Admin' | 'Editor' | 'Viewer'
- `lastActive`: human-readable string ("2 min ago", "1 hr ago", etc.)
- `avatar`: initials (2 chars)
- Storage key: `admin-users`
- Seed: 8 users (6 active, 2 inactive)

### Product
```
{ id: string, name: string, category: string, price: number,
  stock: number, sales: number, image: string }
```
- `id`: "P00N" format
- `image`: empty string (no image files needed)
- Storage key: `admin-products`
- Seed: 6 products across 6 categories

### RevenueDataPoint
```
{ month: string, revenue: number, orders: number }
```
- `month`: 3-char month abbreviation ("Jan"–"Dec")
- `revenue`: integer dollars
- `orders`: integer count
- Storage key: `admin-revenue`
- Seed: 12 months of realistic data

### WeeklyStats (analytics — daily)
```
{ name: string, visitors: number, pageViews: number, bounceRate: number }
```
- `name`: "Mon"–"Sun"
- `bounceRate`: integer percent (0–100)
- Storage key: `admin-weekly-stats`

### TopPage
```
{ page: string, views: number, unique: number }
```
- `page`: URL path string
- Storage key: `admin-top-pages`

### TrafficSource
```
{ source: string, percentage: number, color: string }
```
- `percentage`: integer (all sources sum to 100)
- `color`: CSS variable string e.g. `var(--color-chart-1)`
- Storage key: `admin-traffic-sources`

## Search / Filter Behavior

### Users search (UsersPage)
- Fields searched: name, email, role (case-insensitive substring match)
- Runs on client-side loaded array (no re-fetch)

### Orders filter (OrdersPage)
- Filter by status; 'all' shows every order
- Counts per status displayed in filter buttons

### Products filter
- No text search; all products shown (stock badge indicates availability)

## Data Flow

```
localStorage → loadXxx() → useState(lazy init) → component render
```

Each store file exports exactly one function:
- `loadOrders()` → Order[]
- `loadUsers()` → User[]
- `loadProducts()` → Product[]
- `loadRevenue()` → RevenueDataPoint[]
- `loadWeeklyStats()` → WeeklyStats[]
- `loadTopPages()` → TopPage[]
- `loadTrafficSources()` → TrafficSource[]
- `computeKPIs(orders, users)` → KPICard[]  ← derived, no direct storage

## Constraints
- 1 exported function per file
- No file > 100 lines
- No abstraction layers or shared base classes
- Repetition acceptable
