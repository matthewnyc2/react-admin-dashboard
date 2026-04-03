# Data Contract – React Admin Dashboard

## Persistence Source
All mutable data is stored in browser `localStorage`.  
Keys: `dashboard_orders`, `dashboard_users`, `dashboard_products`,
`dashboard_revenue`, `dashboard_analytics`, `dashboard_top_pages`,
`dashboard_traffic_sources`.  
On first load each key is seeded from the corresponding `src/data/seed-*.ts` file.

---

## Data Models

### Order
| Field     | Type          | Description                       |
|-----------|---------------|-----------------------------------|
| id        | string        | ORD-XXXX format                   |
| customer  | string        | Full name                         |
| email     | string        | Contact email                     |
| product   | string        | Product name string               |
| amount    | number        | Order total in USD cents-free     |
| status    | OrderStatus   | completed/processing/shipped/cancelled/pending |
| date      | string        | ISO date YYYY-MM-DD               |

### User
| Field      | Type               | Description                   |
|------------|--------------------|-------------------------------|
| id         | string             | Numeric string "1"-"8"        |
| name       | string             | Full name                     |
| email      | string             | Unique email                  |
| role       | string             | Admin / Editor / Viewer       |
| status     | active \| inactive | Account state                 |
| lastActive | string            | Human-readable time string    |
| avatar     | string             | Two-letter initials           |

### Product
| Field    | Type   | Description                       |
|----------|--------|-----------------------------------|
| id       | string | P001-P006 format                  |
| name     | string | Display name                      |
| category | string | Laptops/Phones/Tablets/Audio/etc  |
| price    | number | Unit price in USD                 |
| stock    | number | Units in inventory                |
| sales    | number | Total units sold                  |
| image    | string | URL or empty string               |

### RevenueDataPoint
| Field   | Type   | Description           |
|---------|--------|-----------------------|
| month   | string | Jan-Dec abbreviation  |
| revenue | number | Monthly revenue (USD) |
| orders  | number | Monthly order count   |

### AnalyticsDataPoint
| Field      | Type   | Description           |
|------------|--------|-----------------------|
| name       | string | Day abbreviation      |
| visitors   | number | Unique visitors       |
| pageViews  | number | Total page views      |
| bounceRate | number | Percentage 0-100      |

### TopPage
| Field  | Type   | Description         |
|--------|--------|---------------------|
| page   | string | URL path            |
| views  | number | Total page views    |
| unique | number | Unique visitors     |

### TrafficSource
| Field      | Type   | Description               |
|------------|--------|---------------------------|
| source     | string | Source name               |
| percentage | number | Share % (sums to 100)     |
| color      | string | CSS color var reference   |

---

## KPI Derivation Rules
KPI cards are **computed** from stored data – they are never hardcoded.

| KPI Card        | Value Formula                                          | Change Formula                                      |
|-----------------|--------------------------------------------------------|-----------------------------------------------------|
| Total Revenue   | sum(completed orders.amount)                           | (lastMonth.revenue − prevMonth.revenue) / prevMonth |
| Active Users    | count(users where status = active)                     | (activeUsers / totalUsers × 100) − 62              |
| Total Orders    | count(all orders)                                      | (completed / total × 100) − 45                     |
| Conversion Rate | completed.length / total.length × 100                 | rate − 38                                           |

---

## Search / Filter Behaviour
- **Users page**: real-time filter on name, email, role (case-insensitive substring match)
- **Orders page**: tab filter by status; counts per status shown live
- **Products page**: stock-level badge derived from `product.stock` at render time

## Revenue Chart
Reads `dashboard_revenue` from localStorage (12-month array). Displays revenue area
chart and orders bar chart using loaded data, not hardcoded constants.

## Analytics Charts
Reads `dashboard_analytics`, `dashboard_top_pages`, `dashboard_traffic_sources` from
localStorage. Weekly visitor bar chart, bounce-rate line chart, top pages list,
traffic sources progress bars.
