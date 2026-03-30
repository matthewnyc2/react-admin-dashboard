import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { recentOrders, type OrderStatus } from '@/data/mock-data'
import { cn } from '@/lib/utils'

const statusVariant: Record<OrderStatus, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  completed: 'success',
  processing: 'info',
  shipped: 'warning',
  cancelled: 'danger',
  pending: 'default',
}

const statuses: Array<OrderStatus | 'all'> = ['all', 'completed', 'processing', 'shipped', 'pending', 'cancelled']

export function OrdersPage() {
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all')

  const filtered = filter === 'all' ? recentOrders : recentOrders.filter(o => o.status === filter)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Track and manage customer orders</p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {statuses.map(status => (
          <Button
            key={status}
            variant={filter === status ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setFilter(status)}
            className={cn('capitalize', filter !== status && 'text-muted-foreground')}
          >
            {status}
            {status !== 'all' && (
              <span className="ml-1.5 text-xs opacity-60">
                ({recentOrders.filter(o => o.status === status).length})
              </span>
            )}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order History</CardTitle>
          <CardDescription>
            Showing {filtered.length} of {recentOrders.length} orders
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left">
                  <th className="pb-3 label-sm">Order ID</th>
                  <th className="pb-3 label-sm">Customer</th>
                  <th className="pb-3 label-sm hidden md:table-cell">Product</th>
                  <th className="pb-3 label-sm hidden sm:table-cell">Date</th>
                  <th className="pb-3 label-sm text-right">Amount</th>
                  <th className="pb-3 label-sm text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(order => (
                  <tr key={order.id} className="hover:bg-muted/40 transition-colors">
                    <td className="py-2.5 font-mono text-xs text-muted-foreground">{order.id}</td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <Avatar
                          initials={order.customer.split(' ').map(n => n[0]).join('')}
                          className="h-7 w-7 text-[10px]"
                        />
                        <span className="font-medium">{order.customer}</span>
                      </div>
                    </td>
                    <td className="py-2.5 text-muted-foreground hidden md:table-cell">{order.product}</td>
                    <td className="py-2.5 text-muted-foreground hidden sm:table-cell">{order.date}</td>
                    <td className="py-2.5 text-right font-medium tabular-nums">${order.amount.toLocaleString()}</td>
                    <td className="py-2.5 text-center">
                      <Badge variant={statusVariant[order.status]}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
