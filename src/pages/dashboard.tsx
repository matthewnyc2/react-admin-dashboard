import { KPICards } from '@/components/dashboard/kpi-cards'
import { RevenueChart } from '@/components/dashboard/revenue-chart'
import { RecentOrders } from '@/components/dashboard/recent-orders'
import { TopProducts } from '@/components/dashboard/top-products'

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Welcome back! Here's what's happening today.</p>
      </div>

      <section>
        <span className="label-sm mb-3 block">Key Metrics</span>
        <KPICards />
      </section>

      <section>
        <span className="label-sm mb-3 block">Performance</span>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RevenueChart />
          </div>
          <TopProducts />
        </div>
      </section>

      <section>
        <span className="label-sm mb-3 block">Activity</span>
        <RecentOrders />
      </section>
    </div>
  )
}
