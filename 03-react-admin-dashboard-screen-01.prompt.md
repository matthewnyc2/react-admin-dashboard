# Dashboard Overview Screen

## Overall Vibe
Clean, modern, professional admin dashboard with real-time KPI monitoring. Minimal dark/light mode toggle. Modern card-based layout with smooth transitions and active state indicators. Corporate without being sterile. Data-forward with visual hierarchy emphasizing key metrics.

## Design System
- **Color Palette**: Neutral dark backgrounds (charcoal/slate), white/light gray text, accent colors for KPIs (green for trending up, red/orange for alerts, blue for neutral metrics)
- **Typography**: Sans-serif headlines (medium weight), regular body text for data, mono for numbers
- **Spacing**: Generous padding within cards, consistent 16px base unit
- **Components**: Card containers with subtle shadows, trend indicator badges, bar/area charts, recent activity table with alternating row backgrounds

## Page Structure
### Header Bar (Top, Full Width)
- Left: "AdminVue Dashboard" logo/text
- Center: Theme toggle (sun/moon icon, clickable)
- Right: Notification bell with red badge (3), user avatar dropdown

### Main Grid (Two Column Layout)
**Left Column (60%)**
- **KPI Cards Row (4 equal cards)**
  - Card 1: Total Revenue - "$152,450" with green +12% trend badge
  - Card 2: Active Users - "1,248" with green +8% trend badge
  - Card 3: Total Orders - "5,340" with green +15% trend badge
  - Card 4: Conversion Rate - "3.24%" with orange -2% trend badge
- **Revenue Chart (Full Width Below KPIs)**
  - Title: "Revenue Trend"
  - Area chart showing revenue over 7 days, blue/teal color, smooth curve
  - Legend showing "Daily Revenue" with value tooltip on hover
- **Recent Orders Table (Full Width)**
  - Column headers: Order ID, Customer, Amount, Status, Date
  - 5 rows of sample data
  - Status badges: Green "Completed", Blue "Processing", Yellow "Shipped", Gray "Pending"
  - Subtle hover effects on rows

**Right Column (40%)**
- **Top Products Card**
  - Title: "Top 5 Products"
  - Simple numbered list with product names and sales count
  - Sparkline mini-charts for each product
- **Recent Activity Widget**
  - Scrollable list of recent events (orders, user signups, stock alerts)
  - Timestamps and event icons
  - Light background color distinguishing from main cards

### Footer
- Minimal: Company copyright, "Last updated: 2 minutes ago"
